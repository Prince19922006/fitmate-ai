import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import FitMateMascot from '../components/FitMateMascot';

const TOTAL_STEPS = 16;

const CONDITION_OPTIONS = [
  { id: 'none', label: 'None of these' },
  { id: 'pregnancy', label: 'Pregnancy or breastfeeding' },
  { id: 'diabetes', label: 'Diabetes' },
  { id: 'thyroid', label: 'Thyroid condition' },
  { id: 'bp', label: 'High blood pressure' },
  { id: 'heart', label: 'Heart condition' },
  { id: 'kidney', label: 'Kidney condition' },
  { id: 'eating_disorder', label: 'Eating disorder (past or present)' },
  { id: 'limited_mobility', label: 'Limited mobility / joint injury' },
  { id: 'other', label: 'Other medical condition' },
];

const ALLERGY_OPTIONS = ['none', 'peanuts', 'dairy', 'gluten', 'egg', 'soy', 'fish', 'tree_nuts'];
const CUISINE_OPTIONS = ['North', 'South', 'East', 'West', 'Mixed'];

export default function OnboardingPage({ navigate }) {
  const { state, actions } = useApp();
  const { step, answers, blockedUnder18 } = state.onboarding;
  const [customAllergy, setCustomAllergy] = useState('');
  const [heightUnit, setHeightUnit] = useState('cm');
  const [feet, setFeet] = useState('5');
  const [inches, setInches] = useState('6');

  const nameGreeting = answers.name ? `, ${answers.name}` : '';
  const pct = Math.round((step / TOTAL_STEPS) * 100);

  if (blockedUnder18) {
    return (
      <div className="app-column">
        <div className="card stack-md" style={{ textAlign: 'center', padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <FitMateMascot expression="concerned" size={92} />
          </div>
          <h1>FitMate AI is for adults 18+</h1>
          <p className="p2">
            Because you are under 18, we have stopped onboarding kindly and stored zero health data. Growing bodies have special nutrition needs—please talk with a parent or family doctor.
          </p>
          <button type="button" className="btn btn--outline" onClick={() => actions.signOut()}>
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  const goNext = (patch = {}) => {
    if (step === 15) {
      actions.updateOnboardingAnswer(patch, 16);
      actions.completeOnboarding();
      navigate('/plan-ready');
      return;
    }
    actions.updateOnboardingAnswer(patch, Math.min(TOTAL_STEPS, step + 1));
  };

  const goBack = () => {
    if (step > 1) actions.updateOnboardingAnswer({}, step - 1);
  };

  const toggleMulti = (field, value) => {
    const current = answers[field] || [];
    if (value === 'none') {
      actions.updateOnboardingAnswer({ [field]: ['none'] });
      return;
    }
    const withoutNone = current.filter((x) => x !== 'none');
    const next = withoutNone.includes(value)
      ? withoutNone.filter((x) => x !== value)
      : [...withoutNone, value];
    actions.updateOnboardingAnswer({ [field]: next.length ? next : ['none'] });
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return {
          expr: 'happy',
          q: "Hi! I'm FitMate. Let's start your wellness journey!",
          why: 'Takes under 3 minutes — one gentle question at a time.',
          body: (
            <button type="button" className="btn btn--primary" style={{ width: '100%' }} onClick={() => goNext()}>
              Get started →
            </button>
          ),
        };
      case 2:
        return {
          expr: 'happy',
          q: "Let's get to know you. What should I call you?",
          why: 'Why we ask: To personalise your daily messages.',
          body: (
            <div className="stack-md">
              <input
                type="text"
                className="input"
                value={answers.name}
                onChange={(e) => actions.updateOnboardingAnswer({ name: e.target.value })}
                placeholder="e.g. Priya, Rahul, Gagan"
                autoFocus
              />
              <button
                type="button"
                className="btn btn--primary"
                disabled={!answers.name.trim()}
                onClick={() => goNext()}
              >
                Continue →
              </button>
            </div>
          ),
        };
      case 3:
        return {
          expr: 'thinking',
          q: `Nice to meet you${nameGreeting}! How old are you?`,
          why: 'Why we ask: Energy needs depend on age (must be 18+).',
          body: (
            <div className="stack-md">
              <input
                type="number"
                className="input"
                value={answers.age}
                onChange={(e) => actions.updateOnboardingAnswer({ age: e.target.value })}
                placeholder="e.g. 32"
                min="1"
                max="100"
              />
              <button
                type="button"
                className="btn btn--primary"
                disabled={!answers.age}
                onClick={() => goNext()}
              >
                Continue →
              </button>
            </div>
          ),
        };
      case 4:
        return {
          expr: 'thinking',
          q: 'Which should I use for energy estimates?',
          why: 'Why we ask: The Mifflin-St Jeor formula differs slightly for baseline energy.',
          body: (
            <div className="stack-sm">
              {[
                { id: 'female', label: 'Female' },
                { id: 'male', label: 'Male' },
                { id: 'prefer_not_to_say', label: 'Prefer not to say' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`option-tile${answers.sex === opt.id ? ' selected' : ''}`}
                  onClick={() => goNext({ sex: opt.id })}
                >
                  <span>{opt.label}</span>
                  <span>→</span>
                </button>
              ))}
            </div>
          ),
        };
      case 5:
        return {
          expr: 'thinking',
          q: 'How tall are you?',
          why: 'Why we ask: For Asian Indian BMI reference and daily energy estimates.',
          body: (
            <div className="stack-md">
              <div className="row-wrap">
                <button type="button" className={`btn btn--sm ${heightUnit === 'cm' ? 'btn--primary' : 'btn--outline'}`} onClick={() => setHeightUnit('cm')}>cm</button>
                <button type="button" className={`btn btn--sm ${heightUnit === 'ft' ? 'btn--primary' : 'btn--outline'}`} onClick={() => setHeightUnit('ft')}>ft / in</button>
              </div>
              {heightUnit === 'cm' ? (
                <input
                  type="number"
                  className="input"
                  value={answers.heightCm}
                  onChange={(e) => actions.updateOnboardingAnswer({ heightCm: e.target.value })}
                  placeholder="e.g. 168"
                />
              ) : (
                <div className="row-wrap">
                  <input type="number" className="input" style={{ flex: 1 }} value={feet} onChange={(e) => setFeet(e.target.value)} placeholder="Feet" />
                  <input type="number" className="input" style={{ flex: 1 }} value={inches} onChange={(e) => setInches(e.target.value)} placeholder="Inches" />
                </div>
              )}
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  const cm =
                    heightUnit === 'cm'
                      ? Number(answers.heightCm) || 168
                      : Math.round((Number(feet) * 12 + Number(inches)) * 2.54);
                  goNext({ heightCm: String(cm) });
                }}
              >
                Continue →
              </button>
            </div>
          ),
        };
      case 6:
        return {
          expr: 'encouraging',
          q: 'What do you weigh today (kg)?',
          why: 'Why we ask: Starting point only — kept strictly private to you.',
          body: (
            <div className="stack-md">
              <input
                type="number"
                className="input"
                value={answers.weightKg}
                onChange={(e) => actions.updateOnboardingAnswer({ weightKg: e.target.value })}
                placeholder="e.g. 74"
              />
              <button
                type="button"
                className="btn btn--primary"
                disabled={!answers.weightKg}
                onClick={() => goNext()}
              >
                Continue →
              </button>
            </div>
          ),
        };
      case 7:
        return {
          expr: 'happy',
          q: `What would you like to achieve${nameGreeting}?`,
          why: 'Why we ask: Shapes your meal portions and daily missions.',
          body: (
            <div className="stack-sm">
              {[
                { id: 'lose', label: 'Lose weight sustainably' },
                { id: 'maintain', label: 'Maintain my current weight' },
                { id: 'habits', label: 'Build healthier daily habits' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`option-tile${answers.goal === opt.id ? ' selected' : ''}`}
                  onClick={() => goNext({ goal: opt.id })}
                >
                  <span>{opt.label}</span>
                  <span>→</span>
                </button>
              ))}
            </div>
          ),
        };
      case 8:
        return {
          expr: 'encouraging',
          q: 'Is there a target weight you have in mind (kg)?',
          why: 'Why we ask: To check that it stays in a safe, realistic range.',
          skippable: true,
          body: (
            <div className="stack-md">
              <input
                type="number"
                className="input"
                value={answers.targetWeightKg}
                onChange={(e) => actions.updateOnboardingAnswer({ targetWeightKg: e.target.value })}
                placeholder="Optional — e.g. 68"
              />
              <button type="button" className="btn btn--primary" onClick={() => goNext()}>
                Continue →
              </button>
            </div>
          ),
        };
      case 9:
        return {
          expr: 'concerned',
          q: 'Anything I should be careful about?',
          why: 'Why we ask: For your safety — activates doctor notices or gentle modes automatically.',
          body: (
            <div className="stack-sm">
              {CONDITION_OPTIONS.map((c) => {
                const selected = (answers.conditions || []).includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`option-tile${selected ? ' selected' : ''}`}
                    onClick={() => toggleMulti('conditions', c.id)}
                  >
                    <span>{c.label}</span>
                    <span>{selected ? '✓' : ''}</span>
                  </button>
                );
              })}
              <button type="button" className="btn btn--primary" style={{ marginTop: 8 }} onClick={() => goNext()}>
                Continue →
              </button>
            </div>
          ),
        };
      case 10:
        return {
          expr: 'happy',
          q: 'What kind of food do you eat?',
          why: 'Why we ask: So your 7-day Indian plan strictly fits your diet type.',
          body: (
            <div className="stack-sm">
              {[
                { id: 'vegetarian', label: 'Vegetarian' },
                { id: 'eggetarian', label: 'Eggetarian' },
                { id: 'non_vegetarian', label: 'Non-vegetarian' },
                { id: 'vegan', label: 'Vegan' },
                { id: 'jain', label: 'Jain (no onion/garlic/root veg)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`option-tile${answers.dietType === opt.id ? ' selected' : ''}`}
                  onClick={() => goNext({ dietType: opt.id })}
                >
                  <span>{opt.label}</span>
                  <span>→</span>
                </button>
              ))}
            </div>
          ),
        };
      case 11:
        return {
          expr: 'thinking',
          q: 'Any allergies or foods to avoid?',
          why: 'Why we ask: So FitMate never suggests them in meals or recipes.',
          body: (
            <div className="stack-sm">
              <div className="row-wrap">
                {ALLERGY_OPTIONS.map((a) => {
                  const selected = (answers.allergies || []).includes(a);
                  return (
                    <button
                      key={a}
                      type="button"
                      className={`btn btn--sm ${selected ? 'btn--primary' : 'btn--outline'}`}
                      onClick={() => toggleMulti('allergies', a)}
                    >
                      {a === 'none' ? 'None' : a.replace('_', ' ')}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                className="input"
                value={customAllergy}
                onChange={(e) => setCustomAllergy(e.target.value)}
                placeholder="Any other food to avoid? (optional, e.g. brinjal)"
              />
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  const extra = customAllergy.trim();
                  const next = extra
                    ? [...(answers.allergies || []).filter((x) => x !== 'none'), extra]
                    : answers.allergies;
                  goNext({ allergies: next });
                }}
              >
                Continue →
              </button>
            </div>
          ),
        };
      case 12:
        return {
          expr: 'happy',
          q: 'Which Indian cuisines do you enjoy?',
          why: 'Why we ask: Familiar home food is much easier to stick with.',
          skippable: true,
          body: (
            <div className="stack-sm">
              {CUISINE_OPTIONS.map((c) => {
                const selected = (answers.cuisines || []).includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    className={`option-tile${selected ? ' selected' : ''}`}
                    onClick={() => toggleMulti('cuisines', c)}
                  >
                    <span>{c} Indian</span>
                    <span>{selected ? '✓' : ''}</span>
                  </button>
                );
              })}
              <button type="button" className="btn btn--primary" style={{ marginTop: 8 }} onClick={() => goNext()}>
                Continue →
              </button>
            </div>
          ),
        };
      case 13:
        return {
          expr: 'encouraging',
          q: 'What is a comfortable daily food budget?',
          why: 'Why we ask: Helps us keep ingredients practical and affordable.',
          skippable: true,
          body: (
            <div className="stack-sm">
              {[
                { id: 'budget', label: 'Everyday home budget (dal, roti, seasonal sabzi)' },
                { id: 'moderate', label: 'Moderate (adds paneer, eggs, chicken, nuts)' },
                { id: 'flexible', label: 'Flexible (includes tofu, millet, fish, specialty items)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`option-tile${answers.budgetBand === opt.id ? ' selected' : ''}`}
                  onClick={() => goNext({ budgetBand: opt.id })}
                >
                  <span>{opt.label}</span>
                  <span>→</span>
                </button>
              ))}
            </div>
          ),
        };
      case 14:
        return {
          expr: 'thinking',
          q: 'Tell me about your daily routine & activity level.',
          why: 'Why we ask: Sets energy needs and realistic movement goals.',
          body: (
            <div className="stack-sm">
              {[
                { id: 'sedentary', label: 'Mostly desk / sitting work' },
                { id: 'light', label: 'Lightly active (short walks 1–3x/week)' },
                { id: 'moderate', label: 'Moderately active (workouts 3–5x/week)' },
                { id: 'very_active', label: 'Very active (daily vigorous training)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`option-tile${answers.activityLevel === opt.id ? ' selected' : ''}`}
                  onClick={() => actions.updateOnboardingAnswer({ activityLevel: opt.id })}
                >
                  <span>{opt.label}</span>
                  <span>{answers.activityLevel === opt.id ? '✓' : ''}</span>
                </button>
              ))}
              <button type="button" className="btn btn--primary" style={{ marginTop: 8 }} onClick={() => goNext()}>
                Build My Personalised Plan →
              </button>
            </div>
          ),
        };
      default:
        return {
          expr: 'celebrating',
          q: `I'm preparing your personalised plan${nameGreeting}!`,
          why: 'Checking calorie floors, Indian food preferences, and safety rules in code...',
          body: (
            <button type="button" className="btn btn--primary" style={{ width: '100%' }} onClick={() => goNext()}>
              Reveal My FitMate Plan →
            </button>
          ),
        };
    }
  };

  const view = renderStep();

  return (
    <div className="app-column stack-md">
      <div className="stack-sm">
        <div className="row-between">
          <span className="p3" style={{ fontWeight: 700 }}>
            Step {step} of {TOTAL_STEPS}
          </span>
          <span className="p3">{pct}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="card stack-md" style={{ padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <FitMateMascot expression={view.expr} size={96} animate={!state.settings.reducedMotion} />
        </div>
        <h1 style={{ fontSize: 24, textAlign: 'center' }}>{view.q}</h1>
        <p className="p3" style={{ textAlign: 'center' }}>{view.why}</p>

        {view.body}

        <div className="row-between" style={{ marginTop: 6 }}>
          {step > 1 ? (
            <button type="button" className="btn btn--outline btn--sm" onClick={goBack}>
              ← Back
            </button>
          ) : (
            <span />
          )}
          {view.skippable && (
            <button type="button" className="btn btn--outline btn--sm" onClick={() => goNext()}>
              Skip for now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
