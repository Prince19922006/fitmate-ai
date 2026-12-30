import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export default function LogHubPage({ navigate }) {
  const { state, targets, todaySummary, actions } = useApp();
  const [activityType, setActivityType] = useState('Brisk Walk');
  const [activityMins, setActivityMins] = useState('25');
  const [weightInput, setWeightInput] = useState(state.onboarding.answers.weightKg || '');

  const edMode = targets.safety.eatingDisorderSupportMode;

  return (
    <div className="app-column stack-md">
      <h1>Quick Log</h1>
      <p className="p2">Log any common habit in 3 taps or fewer.</p>

      {/* Primary Meal & Scan Entry Points */}
      <div className="grid-2">
        <button type="button" className="card card--green stack-sm" style={{ textAlign: 'left', cursor: 'pointer' }} onClick={() => navigate('/log/meal')}>
          <h3>🍛 Log Indian Meal</h3>
          <p className="p3">Search 210+ household portions, recent meals, or manual entry.</p>
        </button>
        <button type="button" className="card stack-sm" style={{ textAlign: 'left', cursor: 'pointer' }} onClick={() => navigate('/log/scan')}>
          <h3>📷 Meal Photo Scan</h3>
          <p className="p3">Upload a meal photo for labelled estimates you edit before saving.</p>
        </button>
      </div>

      {/* 1-Tap Water Logging */}
      <section className="card stack-sm">
        <div className="row-between">
          <div>
            <h2>Water</h2>
            <p className="p3">Today: {todaySummary.waterGlasses} of 8 glasses</p>
          </div>
          <button type="button" className="btn btn--primary btn--sm" onClick={() => actions.logWater(1)}>
            +1 Glass
          </button>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${Math.min(100, (todaySummary.waterGlasses / 8) * 100)}%` }} />
        </div>
      </section>

      {/* Activity Logging */}
      <section className="card stack-sm">
        <h2>Activity</h2>
        <p className="p3">Today: {todaySummary.activityMinutes} mins logged</p>
        <div className="row-wrap">
          {['Brisk Walk', 'Yoga / Stretch', 'Home Strength', 'Cycling'].map((t) => (
            <button
              key={t}
              type="button"
              className={`btn btn--sm ${activityType === t ? 'btn--primary' : 'btn--outline'}`}
              onClick={() => setActivityType(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="row-wrap">
          <input
            type="number"
            className="input"
            style={{ flex: 1 }}
            value={activityMins}
            onChange={(e) => setActivityMins(e.target.value)}
            placeholder="Minutes"
            aria-label="Activity minutes"
          />
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => actions.logActivity({ type: activityType, minutes: Number(activityMins) || 20 })}
          >
            Log Activity
          </button>
        </div>
      </section>

      {/* Weight Logging (Hidden in ED support mode per Section 13.3) */}
      {!edMode && (
        <section className="card stack-sm">
          <h2>Weight Check (Private)</h2>
          <p className="p3">
            Current Asian Indian BMI: <strong>{targets.safety.bmi || '—'} ({targets.safety.bmiBand})</strong>
          </p>
          <div className="row-wrap">
            <input
              type="number"
              className="input"
              style={{ flex: 1 }}
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              placeholder="Weight in kg"
              aria-label="Weight in kg"
            />
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => actions.logWeight(weightInput)}
            >
              Save Weight
            </button>
          </div>
        </section>
      )}

      {/* Evening Check-in & Blood Reports */}
      <div className="row-wrap">
        <button type="button" className="btn btn--outline" style={{ flex: 1 }} onClick={() => navigate('/check-in')}>
          Evening Check-in (30s)
        </button>
        <button type="button" className="btn btn--indigo" style={{ flex: 1 }} onClick={() => navigate('/reports')}>
          Blood Reports
        </button>
      </div>
    </div>
  );
}
