import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const FAQS = [
  { q: 'I paid for Pro, but it is not active yet — what do I do?', a: 'Tap "Restore Access" in Billing to recheck payment immediately, or submit a ticket below. Our automated reconciliation also checks every 15 minutes.' },
  { q: 'How do I cancel or request a refund?', a: 'Open Billing -> Cancel Subscription (takes 2 taps; access stays active until period end). You can submit and track refund requests on the same screen.' },
  { q: 'Can I turn off XP, badges, and streaks?', a: 'Yes! Open Settings -> Turn Gamification Off. Your meal planning, tracking, and AI coach keep working seamlessly.' },
  { q: 'How do I export or delete my health data?', a: 'Open Settings to download a full JSON export or permanently delete your profile, logs, chats, and blood reports.' },
];

export default function SupportPage() {
  const { state, actions } = useApp();
  const [category, setCategory] = useState('Payment & Access');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [replyText, setReplyText] = useState({});

  const handleCreate = (e) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;
    actions.createTicket({ category, subject: subject.trim(), body: body.trim() });
    setSubject('');
    setBody('');
  };

  return (
    <div className="app-column stack-md">
      <h1>Help &amp; Human Support</h1>
      <p className="p2">
        Quick answers below, or talk to a real human — first response guaranteed within <strong>24 hours</strong>.
      </p>

      {/* Talk to a Human Form */}
      <form onSubmit={handleCreate} className="card card--green stack-sm">
        <h2>Talk to a Human</h2>
        <p className="p3">Your plan &amp; last payment ID attach automatically (never your health data).</p>
        <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Payment &amp; Access</option>
          <option>Refund Request</option>
          <option>Account &amp; Privacy Data</option>
          <option>Meal Plan or App Issue</option>
        </select>
        <input className="input" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Short subject" required />
        <textarea className="textarea" rows="3" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Tell us how we can help..." required />
        <button type="submit" className="btn btn--primary">Create Support Ticket →</button>
      </form>

      {/* Active Tickets */}
      {state.tickets.length > 0 && (
        <div className="stack-sm">
          <h2>Your Support Tickets ({state.tickets.length})</h2>
          {state.tickets.map((t) => (
            <article key={t.id} className="card stack-sm">
              <div className="row-between">
                <strong>{t.id} · {t.subject}</strong>
                <span className="chip chip--amber">{t.status}</span>
              </div>
              <p className="p3">{t.category} · {t.dueText}</p>
              {t.messages.map((m, idx) => (
                <div key={idx} className="p3" style={{ background: '#F3F4F6', padding: 8, borderRadius: 10 }}>
                  <strong>{m.sender}:</strong> {m.text}
                </div>
              ))}
              <div className="row-wrap">
                <input
                  className="input"
                  style={{ flex: 1 }}
                  value={replyText[t.id] || ''}
                  onChange={(e) => setReplyText({ ...replyText, [t.id]: e.target.value })}
                  placeholder="Add a follow-up reply..."
                />
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => {
                    if (!(replyText[t.id] || '').trim()) return;
                    actions.replyToTicket(t.id, replyText[t.id].trim(), 'user');
                    setReplyText({ ...replyText, [t.id]: '' });
                  }}
                >
                  Reply
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* FAQs */}
      <div className="stack-sm">
        <h2>Frequently Asked Questions</h2>
        {FAQS.map((f) => (
          <div key={f.q} className="card stack-sm">
            <h3>{f.q}</h3>
            <p className="p3">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
