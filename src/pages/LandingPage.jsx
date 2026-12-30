import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import FitMateMascot from '../components/FitMateMascot';

const SAMPLE_PLANS = {
  north_veg: {
    label: 'North Indian Veg',
    dailyTotal: '1,480 kcal · 61g protein',
    meals: [
      { slot: 'Breakfast', dish: 'Moong Dal Chilla with Mint Chutney', portion: '2 chillas', kcal: '270 kcal', why: 'Steady morning protein from everyday dal.' },
      { slot: 'Lunch', dish: 'Dal Tadka, Bhindi Sabzi & 2 Phulkas', portion: '1 katori each + 2 rotis', kcal: '460 kcal', why: 'Fits family home cooking with balanced fibre.' },
      { slot: 'Evening snack', dish: 'Roasted Makhana & Green Tea', portion: '1 bowl (30g)', kcal: '130 kcal', why: 'Light crunch at 5 pm without oiliness.' },
      { slot: 'Dinner', dish: 'Palak Paneer, 1 Phulka & Kachumber', portion: '1 bowl + 1 roti', kcal: '420 kcal', why: 'Keeps dinner satisfying so late cravings stay quiet.' },
    ],
  },
  south_veg: {
    label: 'South Indian Veg',
    dailyTotal: '1,440 kcal · 54g protein',
    meals: [
      { slot: 'Breakfast', dish: 'Steamed Idli with Sambar', portion: '2 idlis + 1 katori', kcal: '245 kcal', why: 'Gentle fermented carbs and lentil protein.' },
      { slot: 'Lunch', dish: 'Curd Rice, Sambar & Beans Poriyal', portion: '1 bowl + katori', kcal: '470 kcal', why: 'Cooling midday meal built on familiar staples.' },
      { slot: 'Evening snack', dish: 'Sundal (Tempered Black Chana)', portion: '1 katori (100g)', kcal: '165 kcal', why: 'Slow-release energy before your evening walk.' },
      { slot: 'Dinner', dish: 'Millet Vegetable Khichdi & Sambar', portion: '1 bowl + katori', kcal: '385 kcal', why: 'Light, warm, and easy to digest before sleep.' },
    ],
  },
  eggetarian: {
    label: 'Eggetarian',
    dailyTotal: '1,540 kcal · 78g protein',
    meals: [
      { slot: 'Breakfast', dish: 'Masala Omelette & Multigrain Toast', portion: '2 eggs + 1 slice', kcal: '290 kcal', why: 'High protein start in under 10 minutes.' },
      { slot: 'Lunch', dish: 'Home-Style Egg Curry & 2 Phulkas', portion: '2 eggs + 2 rotis', kcal: '475 kcal', why: 'Practical workday lunch that holds fullness.' },
      { slot: 'Evening snack', dish: 'Sprouted Moong Chaat with Lemon', portion: '1 bowl (120g)', kcal: '155 kcal', why: 'Fresh crunch without processed biscuits.' },
      { slot: 'Dinner', dish: 'Egg Bhurji with 2 Jowar Rotis', portion: '2 eggs + 2 rotis', kcal: '425 kcal', why: 'Simple protein dinner with millet fibre.' },
    ],
  },
  jain: {
    label: 'Jain',
    dailyTotal: '1,455 kcal · 56g protein',
    meals: [
      { slot: 'Breakfast', dish: 'Besan Chilla with Homemade Curd', portion: '2 chillas + curd', kcal: '295 kcal', why: 'Strictly onion, garlic, and root-veg free.' },
      { slot: 'Lunch', dish: 'Jain Moong Dal, Lauki & 2 Jowar Rotis', portion: '1 katori each + 2 rotis', kcal: '430 kcal', why: 'Wholesome, light home lunch for steady energy.' },
      { slot: 'Evening snack', dish: 'Spiced Buttermilk & 6 Almonds', portion: '1 glass + 6 nuts', kcal: '145 kcal', why: 'Hydrating probiotic break between calls.' },
      { slot: 'Dinner', dish: 'Light Whole-Wheat Dal Dhokli', portion: '1.5 bowls', kcal: '410 kcal', why: 'Comforting one-pot evening meal.' },
    ],
  },
};

const MASCOT_MOMENTS = [
  {
    key: 'missed',
    label: 'After missed days',
    expression: 'encouraging',
    says: 'Good to see you. Shall we start with one small thing today?',
    note: 'Never shames you for a broken streak. Your best streak and all XP stay intact.',
  },
  {
    key: 'over',
    label: 'After a heavy meal',
    expression: 'happy',
    says: 'One meal does not decide your week. Here is an easy next one.',
    note: 'Zero red warning screens. FitMate simply helps you choose a lighter next meal.',
  },
  {
    key: 'habit',
    label: 'Building consistency',
    expression: 'celebrating',
    says: 'Three days of logging. That is a habit forming!',
    note: 'Rewards participation and logging, never rapid weight loss or eating less.',
  },
  {
    key: 'safety',
    label: 'Medical question',
    expression: 'concerned',
    says: 'This one is for a doctor. I can help you prepare questions.',
    note: 'Hard calorie floors and medical guardrails are enforced strictly in code.',
  },
];

export default function LandingPage({ navigate }) {
  const { state } = useApp();
  const [sampleKey, setSampleKey] = useState('north_veg');
  const [momentIdx, setMomentIdx] = useState(0);

  const activePlan = SAMPLE_PLANS[sampleKey];
  const activeMoment = MASCOT_MOMENTS[momentIdx];

  return (
    <>
      {/* 1. Centered Monumental Hero bleeding to y = 0 + Interactive Indian Meal Workbench */}
      <section className="landing-hero">
        <div className="public-container">
          <div className="hero-centered">
            <h1 className="hero-display">
              Weight loss built around{' '}
              <span className="hero-inline-mascot">
                <FitMateMascot expression="happy" size={62} animate={false} decorative />
              </span>{' '}
              Indian home food.
            </h1>

            <p className="hero-subcopy">
              A warm daily companion that plans familiar dal, roti, idli, and sabzi meals in under three minutes without pressure or shame.
            </p>

            <div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => navigate(state.user ? '/today' : '/auth')}
              >
                {state.user ? 'Continue to Today' : 'Start in under 3 minutes'}
              </button>
            </div>
          </div>

          {/* Live Interactive Preview Stage above the fold */}
          <div className="workbench-stage" aria-label="Interactive Indian meal plan preview">
            <div className="workbench-header">
              <div>
                <h2 style={{ fontSize: '1.25rem' }}>Preview a real Indian day plan</h2>
                <p className="p3">
                  {activePlan.dailyTotal} · Safe calorie floor checked in code · Every meal explains why it fits
                </p>
              </div>
              <div className="segmented" role="tablist" aria-label="Choose diet style">
                {Object.entries(SAMPLE_PLANS).map(([key, plan]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={sampleKey === key}
                    className="segmented-tab"
                    onClick={() => setSampleKey(key)}
                  >
                    {plan.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="meal-strip">
              {activePlan.meals.map((m) => (
                <div key={m.slot} className="meal-slot-col">
                  <div className="meal-slot-label">{m.slot}</div>
                  <div className="meal-slot-dish">{m.dish}</div>
                  <div className="p3">{m.portion}</div>
                  <div className="meal-slot-why">{m.why}</div>
                  <div className="meal-slot-kcal">{m.kcal}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deep Botanical Contrast Band — Interactive FitMate Companion Voice */}
      <section className="band-forest">
        <div className="public-container">
          <div className="grid-2" style={{ alignItems: 'center', gap: 40 }}>
            <div className="stack-md">
              <h2>A companion that stays kind when real life gets busy</h2>
              <p className="p2">
                Most tracking apps turn one festive dinner or missed week into red warnings and guilt. FitMate pairs a gentle sprout companion with Hinglish-ready coaching and a built-in weekly rest day.
              </p>
              <div>
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => navigate(state.user ? '/coach' : '/auth')}
                >
                  Meet FitMate inside the app
                </button>
              </div>
            </div>

            <div className="mascot-stage">
              <div className="voice-tabs" role="tablist" aria-label="Preview FitMate responses">
                {MASCOT_MOMENTS.map((m, idx) => (
                  <button
                    key={m.key}
                    type="button"
                    role="tab"
                    aria-selected={momentIdx === idx}
                    className="voice-tab"
                    onClick={() => setMomentIdx(idx)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="row-wrap" style={{ alignItems: 'center', gap: 18 }}>
                <FitMateMascot expression={activeMoment.expression} size={86} animate={false} />
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.25rem', lineHeight: 1.35 }}>
                    “{activeMoment.says}”
                  </h3>
                  <p className="p3" style={{ marginTop: 8 }}>
                    {activeMoment.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Rule-Separated Editorial Capabilities (Zero card cages, zero clutter) */}
      <section className="band-light">
        <div className="public-container">
          <h2>Built for everyday Indian routines and clear clinical boundaries</h2>
          <div className="editorial-rows">
            <div className="editorial-row">
              <h3>Three-tap logging for Indian kitchens</h3>
              <p className="p2">
                Search over 210 household portions (roti, katori dal, idli, poha, chai), log water and short walks in one tap, or upload a meal photo where every estimate stays editable before saving.
              </p>
            </div>
            <div className="editorial-row">
              <h3>Plain-language blood report review</h3>
              <p className="p2">
                Upload a lab report with separate privacy consent, verify extracted numbers against your report before viewing explanations, and see clear prompts to discuss out-of-range values with a doctor.
              </p>
            </div>
            <div className="editorial-row">
              <h3>Hard safety floors enforced in code</h3>
              <p className="p2">
                Daily calorie targets never drop below 1,200 kcal for women or 1,500 kcal for men and unspecified profiles. Users under 18 are gently stopped with zero health data stored, and eating-disorder signals pause calorie tracking immediately.
              </p>
            </div>
            <div className="editorial-row">
              <h3>Honest billing and human help</h3>
              <p className="p2">
                Every successful payment unlocks Pro or triggers automatic reconciliation. Talk to a real human in two taps from Help, Coach, or Billing, cancel in two steps, and track refund status inside the app.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Calm Free vs Pro Comparison */}
      <section className="band-light" style={{ paddingTop: 0 }}>
        <div className="public-container">
          <h2>Start free, upgrade only when you want unlimited swaps</h2>
          <p className="p2" style={{ marginTop: 8 }}>
            Clear monthly pricing with two-step cancellation and Razorpay test-mode verification.
          </p>

          <div className="pricing-split">
            <div className="card stack-md" style={{ padding: 28 }}>
              <div>
                <h3>Free</h3>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 800, marginTop: 4 }}>
                  ₹0 / month
                </div>
              </div>
              <p className="p2">
                Full mascot onboarding, one 7-day Indian meal plan, unlimited manual food and water logging, 10 daily AI Coach messages, 2 photo scans per day, 1 blood report review, and full human support.
              </p>
              <div style={{ marginTop: 'auto' }}>
                <button
                  type="button"
                  className="btn btn--outline"
                  onClick={() => navigate(state.user ? '/today' : '/auth')}
                >
                  Start free
                </button>
              </div>
            </div>

            <div className="card card--green stack-md" style={{ padding: 28 }}>
              <div>
                <h3>FitMate Pro</h3>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary)', marginTop: 4 }}>
                  ₹189 / month
                </div>
              </div>
              <p className="p2">
                Unlimited weekly meal plan refreshes and swaps, 50 daily AI Coach messages, 15 meal photo scans per day, 5 blood report reviews per month, and automated payment reconciliation.
              </p>
              <div style={{ marginTop: 'auto' }}>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => navigate('/pricing')}
                >
                  View Pro details
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
