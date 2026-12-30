import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { COPY } from '../i18n/en';

export default function MeSettingsPage({ mode = 'me', navigate }) {
  const { state, targets, actions } = useApp();
  const { answers } = state.onboarding;
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (mode === 'me') {
    return (
      <div className="app-column stack-md">
        <div className="card card--green row-between">
          <div>
            <h1>{answers.name || 'FitMate Member'}</h1>
            <p className="p3">
              {state.user?.email} · Plan: <strong>{state.subscription.plan.toUpperCase()}</strong>
            </p>
          </div>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => navigate('/settings')}>
            Settings ⚙
          </button>
        </div>

        <div className="stack-sm">
          {[
            { path: '/progress', label: 'Progress & Weekly Report', sub: 'Weight trend, Asian Indian BMI & habit days' },
            { path: '/achievements', label: 'Achievements, XP & Streaks', sub: 'Badges and consistency history' },
            { path: '/reports', label: 'Blood Report Explanations', sub: 'Upload, verify & understand lab ranges' },
            { path: '/billing', label: 'Billing, Receipts & Refunds', sub: `Plan: ${state.subscription.plan.toUpperCase()} · Self-service cancel` },
            { path: '/support', label: 'Help & Talk to a Human', sub: 'FAQs & priority support tickets' },
            { path: '/settings', label: 'Profile, Memories & Privacy Controls', sub: 'Edit health profile, toggle gamification, export/delete' },
            ...(state.user?.role === 'admin'
              ? [{ path: '/admin', label: 'Admin Operations Console', sub: 'Tickets, refunds, payment mismatches & safety log' }]
              : []),
          ].map((item) => (
            <button
              key={item.path}
              type="button"
              className="option-tile"
              onClick={() => navigate(item.path)}
            >
              <div>
                <div>{item.label}</div>
                <div className="p3">{item.sub}</div>
              </div>
              <span>→</span>
            </button>
          ))}
        </div>

        <div className="card stack-sm">
          <h3>Public &amp; Legal Links</h3>
          <div className="footer-links" style={{ margin: 0 }}>
            {COPY.nav.footer.map((l) => (
              <a
                key={l.path}
                href={`#${l.path}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(l.path);
                }}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="btn btn--outline"
          onClick={() => {
            actions.signOut();
            navigate('/');
          }}
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <div className="app-column stack-md">
      <div className="row-between">
        <h1>Settings &amp; Privacy</h1>
        <button type="button" className="btn btn--outline btn--sm" onClick={() => navigate('/me')}>
          ← Back to Me
        </button>
      </div>

      {/* Edit Health Profile (FR-05: targets recalculate on save) */}
      <section className="card stack-sm">
        <h2>Health Profile (Live Recalculation)</h2>
        <p className="p3">
          Current target: <strong>{targets.calories ? `${targets.calories} kcal/day` : 'Support Mode'}</strong> · BMI: <strong>{targets.safety.bmi || '—'}</strong>
        </p>
        <div className="grid-2">
          <div>
            <label className="p3">Weight (kg)</label>
            <input
              type="number"
              className="input"
              value={answers.weightKg}
              onChange={(e) => actions.updateOnboardingAnswer({ weightKg: e.target.value })}
            />
          </div>
          <div>
            <label className="p3">Diet Type</label>
            <select
              className="select"
              value={answers.dietType}
              onChange={(e) => {
                actions.updateOnboardingAnswer({ dietType: e.target.value });
                actions.regeneratePlan();
              }}
            >
              <option value="vegetarian">Vegetarian</option>
              <option value="eggetarian">Eggetarian</option>
              <option value="non_vegetarian">Non-vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="jain">Jain</option>
            </select>
          </div>
        </div>
      </section>

      {/* Experience & Accessibility Controls (FR-39, FR-80, FR-81) */}
      <section className="card stack-sm">
        <h2>Experience &amp; Notifications</h2>
        <label className="option-tile">
          <span>Enable Gamification (XP, badges, streaks)</span>
          <input
            type="checkbox"
            checked={state.settings.gamificationEnabled}
            onChange={(e) => actions.updateSettings({ gamificationEnabled: e.target.checked })}
            style={{ width: 22, height: 22 }}
          />
        </label>
        <label className="option-tile">
          <span>Reduce / disable mascot animations</span>
          <input
            type="checkbox"
            checked={state.settings.reducedMotion}
            onChange={(e) => actions.updateSettings({ reducedMotion: e.target.checked })}
            style={{ width: 22, height: 22 }}
          />
        </label>
        <label className="option-tile">
          <span>In-app reminders (Quiet hours {state.settings.quietStart} – {state.settings.quietEnd})</span>
          <input
            type="checkbox"
            checked={state.settings.remindersEnabled}
            onChange={(e) => actions.updateSettings({ remindersEnabled: e.target.checked })}
            style={{ width: 22, height: 22 }}
          />
        </label>
      </section>

      {/* Saved Coach Memories (FR-19) */}
      <section className="card stack-sm">
        <h2>Coach Saved Preferences ({state.coachMemories.length})</h2>
        {state.coachMemories.length === 0 ? (
          <p className="p3">Tell FitMate Coach something like “I don’t like paneer” and it will appear here so you can manage or delete it.</p>
        ) : (
          state.coachMemories.map((m) => (
            <div key={m.id} className="row-between">
              <span className="p2">{m.fact}</span>
              <button type="button" className="btn btn--outline btn--sm" onClick={() => actions.removeMemory(m.id)}>
                Remove
              </button>
            </div>
          ))
        )}
      </section>

      {/* Privacy Rights: Export & Delete (FR-07) */}
      <section className="card stack-sm">
        <h2>Your Privacy &amp; Data Rights</h2>
        <div className="row-wrap">
          <button type="button" className="btn btn--primary btn--sm" onClick={() => actions.exportUserDataJson()}>
            Export My Data (JSON)
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => setConfirmDelete(true)}>
            Delete My Account &amp; Data
          </button>
        </div>

        {confirmDelete && (
          <div className="safety-banner stack-sm">
            <p className="p3">
              <strong>Confirm permanent deletion:</strong> This removes your profile, logs, chats, and blood reports.
            </p>
            <div className="row-wrap">
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                onClick={() => {
                  actions.deleteAccount();
                  navigate('/');
                }}
              >
                Yes, Delete Everything
              </button>
              <button type="button" className="btn btn--outline btn--sm" onClick={() => setConfirmDelete(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </section>

      {/* QA Helper to test role-gated Admin route */}
      <div className="card row-between">
        <span className="p3">QA Role Switch (Current: <strong>{state.user?.role}</strong>)</span>
        <button type="button" className="btn btn--indigo btn--sm" onClick={() => actions.toggleAdminRole()}>
          Switch to {state.user?.role === 'admin' ? 'User' : 'Admin'}
        </button>
      </div>
    </div>
  );
}
