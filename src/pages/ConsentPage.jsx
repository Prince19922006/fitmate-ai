import React, { useState } from 'react';
import { COPY } from '../i18n/en';
import { useApp } from '../context/AppContext';
import FitMateMascot from '../components/FitMateMascot';

export default function ConsentPage({ navigate }) {
  const { actions } = useApp();
  const [healthConsent, setHealthConsent] = useState(false);
  const [aiConsent, setAiConsent] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState(false);

  const canContinue = healthConsent && aiConsent;

  const handleContinue = () => {
    actions.grantConsent({
      healthData: healthConsent,
      aiProcessing: aiConsent,
      analytics: analyticsConsent,
    });
    navigate('/onboarding');
  };

  return (
    <div className="app-column stack-md">
      <div className="card stack-md" style={{ padding: 24 }}>
        <div className="row-wrap">
          <FitMateMascot expression="encouraging" size={64} />
          <div>
            <h1>Your privacy comes first</h1>
            <p className="p3">Aligned with India’s DPDP Act principles · Consent v1.1</p>
          </div>
        </div>

        <p className="p2">
          Before FitMate asks a single health question, please choose what you are comfortable sharing. You can export or permanently delete all data anytime in Settings.
        </p>

        <div className="stack-sm">
          <label className="option-tile">
            <span>
              <strong>Required:</strong> Store my health profile, meal logs &amp; weight privately to build my plan.
            </span>
            <input
              type="checkbox"
              checked={healthConsent}
              onChange={(e) => setHealthConsent(e.target.checked)}
              style={{ width: 22, height: 22 }}
            />
          </label>

          <label className="option-tile">
            <span>
              <strong>Required:</strong> Process my wellness profile with AI to generate Indian meal suggestions &amp; coaching.
            </span>
            <input
              type="checkbox"
              checked={aiConsent}
              onChange={(e) => setAiConsent(e.target.checked)}
              style={{ width: 22, height: 22 }}
            />
          </label>

          <label className="option-tile">
            <span>
              <strong>Optional:</strong> Allow privacy-safe product analytics (never includes health values or chat text).
            </span>
            <input
              type="checkbox"
              checked={analyticsConsent}
              onChange={(e) => setAnalyticsConsent(e.target.checked)}
              style={{ width: 22, height: 22 }}
            />
          </label>
        </div>

        <div className="safety-banner p3">
          <strong>Important:</strong> {COPY.disclaimers.wellness}
        </div>

        <button
          type="button"
          className="btn btn--primary"
          style={{ width: '100%' }}
          disabled={!canContinue}
          onClick={handleContinue}
        >
          I Agree — Meet FitMate →
        </button>
      </div>
    </div>
  );
}
