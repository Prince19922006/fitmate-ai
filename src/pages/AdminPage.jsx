import React from 'react';
import { useApp } from '../context/AppContext';

export default function AdminPage({ navigate }) {
  const { state, actions } = useApp();

  // FR-82: Strict role-based admin access
  if (state.user?.role !== 'admin') {
    return (
      <div className="app-column">
        <div className="safety-banner stack-sm">
          <h1>Admin Access Restricted</h1>
          <p className="p2">Non-admin accounts cannot view admin queues or operations.</p>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => navigate('/today')}>
            Return to Today
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-column app-column--wide stack-md">
      <h1>FitMate Admin Operations</h1>
      <p className="p3">Tickets, refunds, payment reconciliation, flagged AI safety logs, experiment flags &amp; scrubbed analytics.</p>

      {/* Experiment Flags (FR-87) */}
      <section className="card stack-sm">
        <h2>Experiment Flags</h2>
        <div className="row-wrap">
          <button type="button" className="btn btn--outline btn--sm" onClick={() => actions.toggleExperimentFlag('mascotOnboarding')}>
            Mascot Onboarding: {state.admin.experimentFlags.mascotOnboarding ? 'ON' : 'OFF'}
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => actions.toggleExperimentFlag('gamificationCohort')}>
            Gamification Cohort: {state.admin.experimentFlags.gamificationCohort ? 'ON' : 'OFF'}
          </button>
        </div>
      </section>

      {/* Support Tickets Queue (FR-78) */}
      <section className="card stack-sm">
        <h2>Support Ticket Queue ({state.tickets.length})</h2>
        {state.tickets.length === 0 ? (
          <p className="p3">No open tickets.</p>
        ) : (
          state.tickets.map((t) => (
            <div key={t.id} className="card stack-sm" style={{ padding: 12 }}>
              <div className="row-between">
                <strong>{t.id} — {t.subject}</strong>
                <span className="chip chip--amber">{t.status}</span>
              </div>
              <p className="p3">Context: Plan={t.accountContext?.plan || 'free'} · Payment={t.accountContext?.lastPaymentId || 'none'} (health data excluded)</p>
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => actions.replyToTicket(t.id, 'Resolved by FitMate human support team. Thank you for your patience!', 'admin', 'resolved')}
                >
                  Reply &amp; Resolve
                </button>
              </div>
            </div>
          ))
        )}
      </section>

      {/* Refunds & Payment Mismatches */}
      <div className="grid-2">
        <section className="card stack-sm">
          <h2>Refund Requests ({state.subscription.refunds.length})</h2>
          {state.subscription.refunds.length === 0 ? (
            <p className="p3">No refund requests.</p>
          ) : (
            state.subscription.refunds.map((r) => (
              <div key={r.id} className="stack-sm" style={{ paddingBottom: 8, borderBottom: '1px solid var(--color-border)' }}>
                <strong>{r.id} ({r.status})</strong>
                <div className="row-wrap">
                  <button type="button" className="btn btn--primary btn--sm" onClick={() => actions.decideRefund(r.id, 'approved')}>Approve</button>
                  <button type="button" className="btn btn--outline btn--sm" onClick={() => actions.decideRefund(r.id, 'rejected')}>Reject</button>
                </div>
              </div>
            ))
          )}
        </section>

        <section className="card stack-sm">
          <h2>Payment Mismatches ({state.admin.paymentMismatches.length})</h2>
          {state.admin.paymentMismatches.length === 0 ? (
            <p className="p3">Zero payment mismatches.</p>
          ) : (
            state.admin.paymentMismatches.map((m) => (
              <div key={m.id} className="row-between">
                <span className="p3">{m.id} · {m.status}</span>
                {m.status !== 'reconciled' && (
                  <button type="button" className="btn btn--secondary btn--sm" onClick={() => actions.restoreAccess()}>
                    Reconcile
                  </button>
                )}
              </div>
            ))
          )}
        </section>
      </div>

      {/* Flagged AI Safety Replies (FR-84) */}
      <section className="card stack-sm">
        <h2>Flagged AI Replies ({state.admin.flaggedReplies.length})</h2>
        {state.admin.flaggedReplies.length === 0 ? (
          <p className="p3">No flagged replies.</p>
        ) : (
          state.admin.flaggedReplies.map((f) => (
            <div key={f.id} className="safety-banner p3">
              Flagged ({f.at.slice(0, 16)}): “{f.snippet}...”
            </div>
          ))
        )}
      </section>

      {/* Scrubbed Analytics Events (Section 18 — zero health data) */}
      <section className="card stack-sm">
        <h2>Recent Analytics Events ({state.analytics.length})</h2>
        <p className="p3">Strictly stripped of health values, chat text, and report contents.</p>
        {state.analytics.slice(0, 8).map((ev) => (
          <div key={ev.id} className="p3">
            <strong>{ev.name}</strong> · {ev.at.slice(11, 19)} · {JSON.stringify(ev.props)}
          </div>
        ))}
      </section>
    </div>
  );
}
