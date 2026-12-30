import React from 'react';
import { useApp } from '../context/AppContext';
import FitMateMascot from '../components/FitMateMascot';

export default function PlanRevealPage({ navigate }) {
  const { state, targets } = useApp();
  const { answers } = state.onboarding;
  const safety = targets.safety;

  return (
    <div className="app-column stack-md">
      <div className="card card--green stack-md" style={{ textAlign: 'center', padding: 26 }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <FitMateMascot expression="celebrating" size={104} animate={!state.settings.reducedMotion} />
        </div>
        <span className="chip chip--amber" style={{ margin: '0 auto' }}>
          +50 XP · First Steps Badge Unlocked!
        </span>
        <h1>Welcome{answers.name ? `, ${answers.name}` : ''}! Your Indian plan is ready.</h1>
        <p className="p2">
          Built around your <strong>{answers.dietType.replace('_', '-')}</strong> preference and safe, steady daily habits.
        </p>
      </div>

      {safety.notices.length > 0 && (
        <div className="safety-banner stack-sm">
          <h3>Safety notes for you</h3>
          {safety.notices.map((n, i) => (
            <p key={i} className="p3" style={{ color: '#78350f' }}>• {n}</p>
          ))}
        </div>
      )}

      {!safety.eatingDisorderSupportMode ? (
        <div className="card stack-md">
          <h2>Your daily planning targets</h2>
          <p className="p3">
            Calculated in code via Mifflin-St Jeor with a strict safe calorie floor ({targets.floor} kcal/day). Pace is a planning estimate, not a promise.
          </p>
          <div className="grid-2">
            <div className="card card--green">
              <div className="p3">Daily Energy Target</div>
              <div className="h2" style={{ color: 'var(--color-primary)' }}>{targets.calories} kcal</div>
            </div>
            <div className="card">
              <div className="p3">Asian Indian BMI</div>
              <div className="h2">{safety.bmi || '—'} <span className="p3">({safety.bmiBand})</span></div>
            </div>
          </div>
          <div className="row-wrap">
            <span className="chip">Protein: {targets.proteinG}g (25%)</span>
            <span className="chip chip--amber">Carbs: {targets.carbsG}g (45%)</span>
            <span className="chip chip--indigo">Fat: {targets.fatG}g (30%)</span>
          </div>
        </div>
      ) : (
        <div className="card stack-sm">
          <h2>Gentle habit focus</h2>
          <p className="p2">
            Calorie and weight targets are hidden so you can focus calmly on hydration, gentle movement, and supportive check-ins.
          </p>
        </div>
      )}

      <div className="card stack-sm">
        <h3>Ready for your first healthy habit?</h3>
        <p className="p2">Start small: check today’s 3 daily missions or peek at your 7-day Indian meal plan.</p>
        <div className="row-wrap">
          <button type="button" className="btn btn--primary" style={{ flex: 1 }} onClick={() => navigate('/today')}>
            Start First Mission →
          </button>
          <button type="button" className="btn btn--outline" onClick={() => navigate('/plan')}>
            View 7-Day Plan
          </button>
        </div>
      </div>
    </div>
  );
}
