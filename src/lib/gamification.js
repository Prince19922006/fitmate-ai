/**
 * FitMate AI — Gamification Engine (PRD Section 11 & FR-40..FR-48)
 * Rules:
 * - Rewards consistency & participation ONLY (never weight loss or eating less)
 * - Never removes XP and never penalises missed days
 * - Eating-disorder support mode suppresses food XP
 * - Idempotent: same (type, sourceId) never awards XP twice
 */

export const XP_RULES = {
  onboarding: { xp: 50, capPerDay: 1, onceForever: true, label: 'Complete onboarding' },
  meal_log: { xp: 20, capPerDay: 4, onceForever: false, label: 'Log a meal' },
  check_in: { xp: 10, capPerDay: 1, onceForever: false, label: 'Complete daily check-in' },
  activity: { xp: 30, capPerDay: 1, onceForever: false, label: 'Complete activity goal' },
  weekly_consistency: { xp: 150, capPerDay: 1, onceForever: false, label: 'Maintain weekly consistency (5 of 7 days)' },
};

export const BADGE_DEFINITIONS = [
  { code: 'first_steps', name: 'First Steps', rule: 'Complete onboarding', icon: '🌱' },
  { code: 'meal_master', name: 'Meal Master', rule: 'Log meals on 5 of any 7 days', icon: '🍲' },
  { code: 'consistency_champion', name: 'Consistency Champion', rule: 'Be active 5 of 7 days in a week', icon: '✨' },
  { code: 'movement_star', name: 'Movement Star', rule: 'Meet your activity goal on 5 days', icon: '🚶' },
  { code: 'planning_pro', name: 'Planning Pro', rule: "Mark 70% of a week's planned meals as followed", icon: '📋' },
  { code: 'comeback_champion', name: 'Comeback Champion', rule: 'Return and complete a habit after 3 or more missed days', icon: '💚' },
];

export function getTodayKey() {
  // India Standard Time (UTC+5:30) day key by default (PRD 11.4)
  const now = new Date();
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return ist.toISOString().slice(0, 10);
}

/**
 * Idempotent XP awarder respecting caps & eating-disorder safety gate
 */
export function awardXpEvent(xpEvents, { type, sourceId, dateKey = getTodayKey(), eatingDisorderMode = false }) {
  const rule = XP_RULES[type];
  if (!rule) return { awarded: 0, events: xpEvents, reason: 'unknown_type' };

  if (eatingDisorderMode && type === 'meal_log') {
    return { awarded: 0, events: xpEvents, reason: 'ed_safety_gate' };
  }

  // Idempotency check: same type + sourceId cannot earn twice
  if (xpEvents.some((e) => e.type === type && e.sourceId === sourceId)) {
    return { awarded: 0, events: xpEvents, reason: 'duplicate_event' };
  }

  if (rule.onceForever && xpEvents.some((e) => e.type === type)) {
    return { awarded: 0, events: xpEvents, reason: 'once_cap' };
  }

  const todayCount = xpEvents.filter((e) => e.type === type && e.dateKey === dateKey).length;
  if (todayCount >= rule.capPerDay) {
    return { awarded: 0, events: xpEvents, reason: 'daily_cap' };
  }

  const nextEvent = {
    id: `xp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type,
    sourceId,
    xp: rule.xp,
    label: rule.label,
    dateKey,
    createdAt: new Date().toISOString(),
  };

  return {
    awarded: rule.xp,
    events: [nextEvent, ...xpEvents],
    reason: 'awarded',
  };
}

/**
 * Select 3 personalized daily missions (PRD 11.2 & FR-47)
 */
export function getDailyMissions(profile, todayState) {
  const limitedMobility = (profile?.conditions || []).includes('limited_mobility');
  const pool = [
    {
      id: 'm-breakfast',
      title: 'Log your breakfast',
      xpHint: '+20 XP via meal log',
      done: todayState.mealsLogged >= 1,
      actionPath: '/log/meal',
    },
    {
      id: 'm-water',
      title: 'Drink water through the day (6+ glasses)',
      xpHint: 'Hydration habit',
      done: todayState.waterGlasses >= 6,
      actionPath: '/log',
    },
    limitedMobility
      ? {
          id: 'm-plan',
          title: 'Follow one meal from your personalised plan',
          xpHint: 'Plan habit',
          done: todayState.plannedMealsEaten >= 1,
          actionPath: '/plan',
        }
      : {
          id: 'm-walk',
          title: 'Take a short walk (15+ mins)',
          xpHint: '+30 XP via activity log',
          done: todayState.activityMinutes >= 15,
          actionPath: '/log',
        },
    {
      id: 'm-checkin',
      title: 'Complete your evening check-in',
      xpHint: '+10 XP once/day',
      done: todayState.checkedInToday,
      actionPath: '/check-in',
    },
  ];
  return pool.slice(0, 3);
}

/**
 * Compute badges unlocked from history (idempotent)
 */
export function evaluateBadges({ onboardingDone, mealLogs, activityLogs, planDays, existingBadges }) {
  const unlocked = new Set(existingBadges || []);
  if (onboardingDone) unlocked.add('first_steps');

  const uniqueMealDays = new Set((mealLogs || []).map((m) => m.dateKey)).size;
  if (uniqueMealDays >= 5) unlocked.add('meal_master');

  const uniqueActivityDays = new Set((activityLogs || []).map((a) => a.dateKey)).size;
  if (uniqueActivityDays >= 5) unlocked.add('movement_star');

  const allActiveDays = new Set([
    ...(mealLogs || []).map((m) => m.dateKey),
    ...(activityLogs || []).map((a) => a.dateKey),
  ]);
  if (allActiveDays.size >= 5) unlocked.add('consistency_champion');

  if (planDays && planDays.length > 0) {
    const allPlanned = planDays.flatMap((d) => d.meals);
    const eaten = allPlanned.filter((m) => m.status === 'eaten').length;
    if (allPlanned.length > 0 && eaten / allPlanned.length >= 0.7) {
      unlocked.add('planning_pro');
    }
  }

  return Array.from(unlocked);
}
