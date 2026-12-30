import React from 'react';
import { useApp } from '../context/AppContext';
import { BADGE_DEFINITIONS } from '../lib/gamification';

export default function ProgressPage({ mode = 'progress', navigate }) {
  const { state, targets, todaySummary } = useApp();
  const edMode = targets.safety.eatingDisorderSupportMode;

  const activeDays = new Set([
    ...state.mealLogs.map((m) => m.dateKey),
    ...state.activityLogs.map((a) => a.dateKey),
    ...state.checkIns.map((c) => c.dateKey),
  ]).size;

  const weights = state.weightLogs || [];

  if (mode === 'achievements') {
    return (
      <div className="app-column stack-md">
        <h1>Achievements &amp; Streaks</h1>
        {!state.settings.gamificationEnabled ? (
          <div className="card stack-sm">
            <p className="p2">Gamification is currently turned off in Settings. Your tracking continues normally.</p>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => navigate('/settings')}>
              Manage in Settings
            </button>
          </div>
        ) : (
          <>
            <div className="card card--green row-between">
              <div>
                <div className="p3">Total Consistency XP</div>
                <div className="h1" style={{ color: 'var(--color-primary)' }}>{todaySummary.totalXp} XP</div>
                <p className="p3">XP rewards participation only — never weight loss or eating less.</p>
              </div>
              <div className="chip chip--amber">🌱 {state.streak.current}d streak</div>
            </div>

            <h2>Badges</h2>
            <div className="grid-2">
              {BADGE_DEFINITIONS.map((b) => {
                const earned = state.badges.includes(b.code);
                return (
                  <div key={b.code} className={`card stack-sm${earned ? ' card--green' : ''}`} style={{ opacity: earned ? 1 : 0.65 }}>
                    <div style={{ fontSize: 28 }}>{b.icon}</div>
                    <h3>{b.name}</h3>
                    <p className="p3">{b.rule}</p>
                    <span className={`chip ${earned ? '' : 'chip--amber'}`} style={{ width: 'fit-content' }}>
                      {earned ? 'Unlocked ✓' : 'In progress'}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="card stack-sm">
              <h3>Recent XP History</h3>
              {state.xpEvents.length === 0 ? (
                <p className="p3">Log a meal or complete a check-in to start earning XP.</p>
              ) : (
                state.xpEvents.slice(0, 10).map((e) => (
                  <div key={e.id} className="row-between" style={{ padding: '6px 0', borderBottom: '1px solid var(--color-border)' }}>
                    <span className="p3">{e.label} ({e.dateKey})</span>
                    <strong style={{ color: 'var(--color-primary)' }}>+{e.xp} XP</strong>
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="app-column stack-md">
      <div className="row-between">
        <h1>Your Progress</h1>
        <button type="button" className="btn btn--outline btn--sm" onClick={() => navigate('/achievements')}>
          Badges &amp; XP →
        </button>
      </div>

      <div className="card card--green stack-sm">
        <h2>Weekly Consistency: {Math.min(7, activeDays)} of 7 days</h2>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${Math.min(100, (activeDays / 7) * 100)}%` }} />
        </div>
        <p className="p3">
          One automatic rest day per week protects your streak — no penalties for life happening.
        </p>
      </div>

      {!edMode && (
        <div className="card stack-sm">
          <div className="row-between">
            <h2>Weight Trend &amp; BMI</h2>
            <span className="chip">Asian Indian BMI: {targets.safety.bmi || '—'} ({targets.safety.bmiBand})</span>
          </div>
          {weights.length < 2 ? (
            <p className="p3">
              Current logged weight: <strong>{weights[0]?.weightKg || state.onboarding.answers.weightKg || '—'} kg</strong>. Log a second check-in from the Log tab to draw your trend curve.
            </p>
          ) : (
            <svg viewBox="0 0 360 120" width="100%" height="120" role="img" aria-label="Private weight trend chart">
              <rect width="360" height="120" rx="12" fill="#FAFAF7" />
              {(() => {
                const vals = weights.slice(-7).map((w) => w.weightKg);
                const min = Math.min(...vals) - 1;
                const max = Math.max(...vals) + 1;
                const pts = vals
                  .map((v, i) => {
                    const x = 24 + (i * 312) / Math.max(1, vals.length - 1);
                    const y = 96 - ((v - min) / Math.max(1, max - min)) * 72;
                    return `${x},${y}`;
                  })
                  .join(' ');
                return <polyline fill="none" stroke="#157F4C" strokeWidth="3.5" strokeLinecap="round" points={pts} />;
              })()}
            </svg>
          )}
        </div>
      )}

      <div className="card stack-sm">
        <h3>Weekly Focus Suggestion</h3>
        <p className="p2">
          Keep aiming for 1 balanced Indian protein source (dal, curd, paneer, sprouts, eggs, or lean chicken) at lunch and a calm 20-minute evening walk.
        </p>
      </div>
    </div>
  );
}
