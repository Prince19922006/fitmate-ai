/**
 * FitMate AI — Deterministic Health Calculations & Safety Rules (PRD Section 13)
 * All calorie targets, floors, BMI bands, and safety gates run strictly in code,
 * never delegated to an LLM.
 */

export const ACTIVITY_FACTORS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  very_active: 1.725,
};

/**
 * Asian Indian BMI bands (PRD Section 13.2)
 */
export function calculateBmi(weightKg, heightCm) {
  const w = Number(weightKg);
  const hM = Number(heightCm) / 100;
  if (!w || !hM || hM <= 0) return { bmi: null, band: 'Unknown' };
  const bmi = Number((w / (hM * hM)).toFixed(1));
  let band = 'Normal';
  if (bmi < 18.5) band = 'Underweight';
  else if (bmi <= 22.9) band = 'Normal';
  else if (bmi <= 24.9) band = 'Overweight';
  else band = 'Obesity';
  return { bmi, band };
}

/**
 * Evaluates PRD Section 13.3 Safety Gates
 */
export function evaluateSafetyGates(profile) {
  const age = Number(profile.age || 0);
  const conditions = Array.isArray(profile.conditions) ? profile.conditions : [];
  const { bmi, band } = calculateBmi(profile.weightKg, profile.heightCm);

  const hasPregnancy = conditions.includes('pregnancy');
  const hasEatingDisorder = conditions.includes('eating_disorder');
  const hasMajorCondition = conditions.some((c) =>
    ['diabetes', 'kidney', 'heart', 'thyroid', 'bp', 'other'].includes(c)
  );

  const notices = [];
  let blockedUnder18 = false;
  let restrictCalorieDeficit = false;
  let eatingDisorderSupportMode = false;
  let rejectedTargetWeight = false;
  let paceAdjusted = false;

  if (age > 0 && age < 18) {
    blockedUnder18 = true;
    notices.push(
      'FitMate AI is designed only for adults aged 18 and above. Please consult a paediatrician or family doctor for healthy teen guidance.'
    );
  }

  if (hasPregnancy) {
    restrictCalorieDeficit = true;
    notices.push(
      'Because you noted pregnancy or breastfeeding, we have disabled calorie deficits and switched to gentle nourishment habits. Please check nutrition plans with your doctor.'
    );
  }

  if (hasEatingDisorder) {
    eatingDisorderSupportMode = true;
    restrictCalorieDeficit = true;
    notices.push(
      'We care about your wellbeing. Calorie targets, weight goals, weight charts, and food XP are turned off so FitMate stays supportive. Please consider speaking with a qualified doctor or counsellor.'
    );
  }

  if (bmi !== null && bmi < 18.5 && profile.goal === 'lose') {
    restrictCalorieDeficit = true;
    notices.push(
      'Your current BMI is below 18.5 (Underweight). Weight-loss targets are turned off—focus on nourishing, balanced habits and check in with a doctor.'
    );
  }

  if (profile.targetWeightKg && profile.heightCm) {
    const targetCheck = calculateBmi(profile.targetWeightKg, profile.heightCm);
    if (targetCheck.bmi !== null && targetCheck.bmi < 18.5) {
      rejectedTargetWeight = true;
      notices.push(
        `A target weight of ${profile.targetWeightKg} kg falls below a healthy BMI of 18.5 for your height. Let's aim for a gentle, nourishing weight range instead.`
      );
    }
  }

  if (hasMajorCondition) {
    notices.push(
      'You mentioned a medical condition. FitMate provides general wellness guidance only—please discuss dietary changes with your doctor.'
    );
  }

  if (profile.requestedPaceKgPerWeek && Number(profile.requestedPaceKgPerWeek) > 0.5) {
    paceAdjusted = true;
    notices.push(
      'We set your planning pace to a safe maximum of 0.5 kg per week. Sustainable habits last much longer than rapid restriction.'
    );
  }

  return {
    bmi,
    bmiBand: band,
    blockedUnder18,
    restrictCalorieDeficit,
    eatingDisorderSupportMode,
    rejectedTargetWeight,
    paceAdjusted,
    hasMajorCondition,
    notices,
  };
}

/**
 * Mifflin-St Jeor + Floor + Macro Split (PRD Section 13.1)
 */
export function calculateTargets(profile) {
  const safety = evaluateSafetyGates(profile);

  if (safety.blockedUnder18) {
    return { blocked: true, safety, calories: null, proteinG: null, carbsG: null, fatG: null };
  }

  const weightKg = Number(profile.weightKg) || 70;
  const heightCm = Number(profile.heightCm) || 168;
  const age = Number(profile.age) || 30;
  const sex = profile.sex || 'prefer_not_to_say';
  const activity = profile.activityLevel || 'light';

  let s = -78;
  if (sex === 'male') s = 5;
  else if (sex === 'female') s = -161;

  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + s;
  const factor = ACTIVITY_FACTORS[activity] || ACTIVITY_FACTORS.light;
  const maintenance = Math.round(bmr * factor);

  const floor = sex === 'female' ? 1200 : 1500;

  let targetCalories = maintenance;
  if (profile.goal === 'lose' && !safety.restrictCalorieDeficit) {
    const deficit = Math.min(500, Math.round(maintenance * 0.22));
    targetCalories = Math.max(floor, maintenance - deficit);
  } else {
    targetCalories = Math.max(floor, maintenance);
  }

  // In eating-disorder support mode, do not display calorie/weight targets
  if (safety.eatingDisorderSupportMode) {
    return {
      blocked: false,
      safety,
      maintenance,
      calories: null,
      proteinG: null,
      carbsG: null,
      fatG: null,
      waterGlasses: 8,
      activityMinutes: 25,
      safePaceKgPerWeek: null,
    };
  }

  // Starting macro split: 25% protein, 45% carbs, 30% fat
  const proteinG = Math.round((targetCalories * 0.25) / 4);
  const carbsG = Math.round((targetCalories * 0.45) / 4);
  const fatG = Math.round((targetCalories * 0.3) / 9);

  return {
    blocked: false,
    safety,
    bmr: Math.round(bmr),
    maintenance,
    floor,
    calories: targetCalories,
    proteinG,
    carbsG,
    fatG,
    waterGlasses: 8,
    activityMinutes: activity === 'sedentary' ? 20 : 30,
    safePaceKgPerWeek: profile.goal === 'lose' && !safety.restrictCalorieDeficit ? 0.45 : 0,
  };
}
