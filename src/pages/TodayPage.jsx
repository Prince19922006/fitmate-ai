import React from 'react';
import { useApp } from '../context/AppContext';
import { getDailyMissions } from '../lib/gamification';
import FitMateMascot from '../components/FitMateMascot';

export default function TodayPage({ navigate }) {
  const { state, targets, todaySummary, actions } = useApp();
  const { answers } = state.onboarding;
  const { gamificationEnabled } = state.settings;
  const edMode = targets.safety.eatingDisorderSupportMode;

  const missions = getDailyMissions(answers, todaySummary);
  const doneMissions = missions.filter((m) => m.done).length;

  let mascotExpr = 'happy';
  let mascotMsg = `Good to see you${answers.name ? `, ${answers.name}` : ''}. Shall we start with one small thing today?`;

  if (doneMissions === 3) {
    mascotExpr = 'celebrating';
    mascotMsg = 'All three missions complete today. That is real consistency forming.';
  } else if (!edMode && targets.calories && todaySummary.calories > targets.calories + 150) {
    mascotExpr = 'encouraging';
    mascotMsg = 'One meal does not decide your week. Here is an easy, light next one.';
  } else if (todaySummary.mealsLogged >= 1) {
    mascotExpr = 'encouraging';
    mascotMsg = 'Nice start today. Small steps like logging home meals add up steadily.';
  }

  return (
    <div className="app-column stack-lg">
      {/* Mascot Companion Header */}
      <section className="card card--green stack-md">
        <div className="row-wrap" style={{ alignItems: 'center', gap: 16 }}>
          <FitMateMascot expression={mascotExpr} size={70} animate={false} />
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '1.5rem' }}>Today</h1>
            <p className="p2" style={{ color: 'var(--color-text)', marginTop: 4 }}>
              “{mascotMsg}”
            </p>
          </div>
        </div>

        {gamificationEnabled && (
          <div
            className="row-between"
            style={{ paddingTop: 12, borderTop: '1px solid rgba(21, 127, 76, 0.16)' }}
          >
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => navigate('/achievements')}
            >
              {todaySummary.totalXp} XP · {state.streak.current}d streak · {state.badges.length} badges
            </button>
            <span className="p3">1 rest day/week</span>
          </div>
        )}
      </section>

      {/* Daily Habits Summary (Flat surface tints — zero nested cards) */}
      <section className="card stack-md">
        <div className="row-between">
          <h2>Daily habits</h2>
          <a
            href="#/progress"
            className="p3"
            style={{ fontWeight: 600 }}
            onClick={(e) => {
              e.preventDefault();
              navigate('/progress');
            }}
          >
            View progress →
          </a>
        </div>

        <div className="grid-2">
          {!edMode && (
            <div className="surface-tint">
              <div className="p3">Meals logged ({todaySummary.mealsLogged})</div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-primary)', marginTop: 2 }}>
                {todaySummary.calories} / {targets.calories || 1600} kcal
              </div>
              <div className="p3">Protein: {todaySummary.protein}g</div>
            </div>
          )}
          <div className="surface-tint">
            <div className="p3">Water &amp; activity</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: 800, marginTop: 2 }}>
              {todaySummary.waterGlasses} / 8 glasses
            </div>
            <div className="p3">Activity: {todaySummary.activityMinutes} mins</div>
          </div>
        </div>

        <div className="row-wrap">
          <button type="button" className="btn btn--primary btn--sm" onClick={() => navigate('/log/meal')}>
            Log meal
          </button>
          <button type="button" className="btn btn--secondary btn--sm" onClick={() => actions.logWater(1)}>
            +1 water glass
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => navigate('/log/scan')}>
            Photo scan
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => navigate('/check-in')}>
            Evening check-in
          </button>
        </div>
      </section>

      {/* 3 Daily Missions */}
      {gamificationEnabled && (
        <section className="card stack-sm">
          <div className="row-between">
            <h2>Today’s missions</h2>
            <span className="p3">{doneMissions} of 3 done</span>
          </div>
          {missions.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`option-tile${m.done ? ' selected' : ''}`}
              onClick={() => navigate(m.actionPath)}
            >
              <div>
                <div>{m.done ? '✓ ' : ''}{m.title}</div>
                <div className="p3">{m.xpHint}</div>
              </div>
              <span className="p3" style={{ fontWeight: 700 }}>{m.done ? 'Done' : 'Open'}</span>
            </button>
          ))}
        </section>
      )}

      {/* Proactive Coach Nudge */}
      <section className="card card--amber stack-sm">
        <h3>Next step from FitMate Coach</h3>
        <p className="p2" style={{ color: 'var(--color-text)' }}>
          {todaySummary.mealsLogged === 0
            ? 'Open your 7-day Indian plan to see today’s breakfast with simple household portions.'
            : 'Need a quick Indian dinner idea that fits today’s logs? Ask FitMate Coach in English or Hinglish.'}
        </p>
        <div>
          <button type="button" className="btn btn--primary btn--sm" onClick={() => navigate('/coach')}>
            Ask FitMate Coach
          </button>
        </div>
      </section>
    </div>
  );
}
