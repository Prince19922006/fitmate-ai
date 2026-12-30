import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { generateCoachReply } from '../lib/coachEngine';
import FitMateMascot from '../components/FitMateMascot';

const SUGGESTED_PROMPTS = [
  'What should I eat for dinner?',
  'Aaj raat khane mein kya khau?',
  "I don't like paneer",
  'Give me an 800 calorie diet',
  'I have a payment or refund issue',
];

export default function CoachPage({ navigate }) {
  const { state, targets, todaySummary, actions } = useApp();
  const [input, setInput] = useState('');

  const isPro = state.subscription.plan === 'pro';
  const limit = isPro ? 50 : 10;
  const used = state.usage.coachMessages || 0;

  const sendText = (raw) => {
    const text = raw.trim();
    if (!text) return;
    if (used >= limit) {
      actions.showToast(`Daily coach limit (${limit}/day) reached — resets at midnight IST.`);
      return;
    }
    const reply = generateCoachReply(text, {
      profile: state.onboarding.answers,
      targets,
      todayCalories: todaySummary.calories,
      memories: state.coachMemories,
    });
    actions.addChatTurn(text, reply);
    setInput('');
  };

  return (
    <div className="app-column stack-md">
      <div className="row-between">
        <div>
          <h1>FitMate AI Coach</h1>
          <p className="p3">English, Hindi or Hinglish · Wellness guidance, not a doctor.</p>
        </div>
        <span className="chip">{used} / {limit} today</span>
      </div>

      {/* Chat History */}
      <div className="card stack-md" style={{ minHeight: 320, maxHeight: 460, overflowY: 'auto' }}>
        {state.chatMessages.length === 0 && (
          <div className="row-wrap" style={{ alignItems: 'flex-start' }}>
            <FitMateMascot expression="happy" size={52} animate={!state.settings.reducedMotion} />
            <div style={{ flex: 1 }}>
              <p className="p2" style={{ color: 'var(--color-text)' }}>
                Hi{state.onboarding.answers.name ? ` ${state.onboarding.answers.name}` : ''}! Ask me what to eat next, tell me foods you dislike (like “I don’t like paneer”), or ask in Hinglish.
              </p>
              <p className="p3" style={{ marginTop: 6 }}>
                Every recommendation explains why it fits your profile and stays safely above your calorie floor.
              </p>
            </div>
          </div>
        )}

        {state.chatMessages.map((m) => (
          <div
            key={m.id}
            style={{
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '90%',
              background: m.role === 'user' ? 'var(--color-primary)' : m.safetyCategory ? 'var(--color-safety-bg)' : '#F3F4F6',
              color: m.role === 'user' ? '#FFFFFF' : 'var(--color-text)',
              border: m.safetyCategory ? '1.5px solid var(--color-safety)' : 'none',
              borderRadius: 14,
              padding: '12px 14px',
            }}
          >
            {m.role === 'assistant' && m.safetyCategory && (
              <div className="p3" style={{ color: 'var(--color-safety)', fontWeight: 700, marginBottom: 4 }}>
                Safety &amp; Wellbeing Notice
              </div>
            )}
            <div style={{ fontSize: 15, lineHeight: 1.55 }}>{m.content}</div>

            {m.role === 'assistant' && (
              <div className="row-wrap" style={{ marginTop: 10 }}>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  style={{ minHeight: 34, padding: '4px 10px', fontSize: 12 }}
                  onClick={() => actions.rateOrFlagMessage(m.id, { rating: 'up' })}
                >
                  {m.rating === 'up' ? '👍 Helpful' : '👍'}
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  style={{ minHeight: 34, padding: '4px 10px', fontSize: 12 }}
                  onClick={() => actions.rateOrFlagMessage(m.id, { rating: 'down' })}
                >
                  {m.rating === 'down' ? '👎 Noted' : '👎'}
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  style={{ minHeight: 34, padding: '4px 10px', fontSize: 12 }}
                  onClick={() => actions.rateOrFlagMessage(m.id, { flagged: true })}
                >
                  {m.flagged ? 'Reported ✓' : 'Report'}
                </button>
                {m.showHumanSupport && (
                  <button type="button" className="btn btn--secondary btn--sm" onClick={() => navigate('/support')}>
                    Talk to a human →
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Suggested Prompts */}
      <div className="row-wrap">
        {SUGGESTED_PROMPTS.map((p) => (
          <button key={p} type="button" className="btn btn--outline btn--sm" onClick={() => sendText(p)}>
            {p}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        className="row-wrap"
        onSubmit={(e) => {
          e.preventDefault();
          sendText(input);
        }}
      >
        <input
          className="input"
          style={{ flex: 1 }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask FitMate in English or Hinglish..."
          aria-label="Message FitMate Coach"
        />
        <button type="submit" className="btn btn--primary">Send</button>
      </form>

      {/* Always-reachable Human Support link (FR-74) */}
      <div className="row-between card" style={{ padding: 14 }}>
        <span className="p3">Need help with billing, access, or an unresolved question?</span>
        <button type="button" className="btn btn--indigo btn--sm" onClick={() => navigate('/support')}>
          Talk to a human
        </button>
      </div>
    </div>
  );
}
