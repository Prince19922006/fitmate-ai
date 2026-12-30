import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { COPY } from '../i18n/en';

export default function PricingBillingPage({ mode = 'pricing', navigate }) {
  const { state, actions } = useApp();
  const { subscription } = state;
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [refundReason, setRefundReason] = useState('');
  const [refundPaymentId, setRefundPaymentId] = useState('');

  if (mode === 'billing') {
    return (
      <div className="app-column stack-md">
        <div className="row-between">
          <h1>Billing &amp; Subscription</h1>
          <button type="button" className="btn btn--indigo btn--sm" onClick={() => navigate('/support')}>
            Talk to a human
          </button>
        </div>

        <div className="safety-banner p3">
          <strong>Test Mode Notice:</strong> {COPY.disclaimers.testPayments}
        </div>

        <div className="card card--green stack-sm">
          <div className="row-between">
            <div>
              <div className="p3">Current Plan</div>
              <h2>{subscription.plan === 'pro' ? 'FitMate Pro (₹189/month)' : 'FitMate Free (₹0)'}</h2>
              <p className="p3">
                Status: <strong>{subscription.status}</strong>
                {subscription.renewalDate ? ` · ${subscription.cancelAtPeriodEnd ? 'Access ends' : 'Renews'} on ${subscription.renewalDate}` : ''}
              </p>
            </div>
            {subscription.plan !== 'pro' && (
              <button type="button" className="btn btn--primary btn--sm" onClick={() => navigate('/pricing')}>
                Upgrade to Pro
              </button>
            )}
          </div>

          <div className="row-wrap" style={{ marginTop: 6 }}>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => actions.restoreAccess()}>
              Restore Access (Recheck Payment)
            </button>
            {subscription.plan === 'pro' && !subscription.cancelAtPeriodEnd && (
              <button type="button" className="btn btn--outline btn--sm" onClick={() => setConfirmCancel(true)}>
                Cancel Subscription
              </button>
            )}
          </div>

          {confirmCancel && (
            <div className="card stack-sm" style={{ marginTop: 8 }}>
              <h3>Confirm cancellation (Step 2 of 2)</h3>
              <p className="p3">Your Pro access will continue until {subscription.renewalDate}, and you will not be billed again.</p>
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => {
                    actions.cancelSubscription();
                    setConfirmCancel(false);
                  }}
                >
                  Confirm Cancel
                </button>
                <button type="button" className="btn btn--outline btn--sm" onClick={() => setConfirmCancel(false)}>
                  Keep Pro
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Receipts & Refund Request */}
        <div className="card stack-sm">
          <h2>Payment History &amp; Receipts</h2>
          {subscription.payments.length === 0 ? (
            <p className="p3">No payments yet. Try Razorpay Test Mode checkout on the Pricing page.</p>
          ) : (
            subscription.payments.map((p) => (
              <div key={p.id} className="row-between" style={{ padding: '8px 0', borderBottom: '1px solid var(--color-border)' }}>
                <div>
                  <div style={{ fontWeight: 700 }}>₹{p.amount} · {p.id}</div>
                  <div className="p3">{p.date.slice(0, 10)} · Status: {p.status} ({p.mode})</div>
                </div>
                {p.status !== 'failed' && (
                  <button type="button" className="btn btn--outline btn--sm" onClick={() => setRefundPaymentId(p.id)}>
                    Request Refund
                  </button>
                )}
              </div>
            ))
          )}

          {refundPaymentId && (
            <form
              className="card stack-sm"
              onSubmit={(e) => {
                e.preventDefault();
                actions.requestRefund(refundPaymentId, refundReason || 'Requested via self-service billing');
                setRefundPaymentId('');
                setRefundReason('');
              }}
            >
              <h3>Request Refund for {refundPaymentId}</h3>
              <input className="input" value={refundReason} onChange={(e) => setRefundReason(e.target.value)} placeholder="Brief reason (optional)" />
              <button type="submit" className="btn btn--secondary btn--sm">Submit Refund Request</button>
            </form>
          )}
        </div>

        {/* Refund Status Tracking (FR-71) */}
        {subscription.refunds.length > 0 && (
          <div className="card stack-sm">
            <h2>Refund Requests</h2>
            {subscription.refunds.map((r) => (
              <div key={r.id} className="row-between" style={{ padding: '6px 0' }}>
                <div>
                  <strong>{r.id}</strong> ({r.paymentId})
                  <div className="p3">{r.reason}</div>
                </div>
                <span className="chip chip--amber">{r.status}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="public-container" style={{ paddingTop: 28, paddingBottom: 24 }}>
      <div className="stack-md" style={{ maxWidth: 880, margin: '0 auto' }}>
        <h1>Simple, transparent pricing</h1>
        <p className="p1">
          Clear renewal and 2-step cancellation terms shown before you ever pay. Currently running in Razorpay <strong>TEST MODE</strong>.
        </p>

        <div className="grid-2">
          <article className="card stack-md">
            <span className="chip" style={{ width: 'fit-content' }}>Free</span>
            <h2>₹0 / month</h2>
            <ul style={{ paddingLeft: 18 }} className="stack-sm p2">
              <li>Full mascot onboarding, Indian food logging &amp; gamification</li>
              <li>One personalised 7-day Indian meal plan</li>
              <li>10 AI Coach messages per day</li>
              <li>2 Meal Photo Scans per day</li>
              <li>1 Blood Report explanation</li>
              <li>Full human support, safety rules, data export &amp; delete</li>
            </ul>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => navigate(state.user ? '/today' : '/auth')}
            >
              Start Free
            </button>
          </article>

          <article className="card card--green stack-md">
            <span className="chip chip--amber" style={{ width: 'fit-content' }}>Pro · Monthly Test Price</span>
            <h2>₹189 / month</h2>
            <p className="p3">Auto-renews monthly. Cancel in 2 taps anytime from Billing; 7-day refund window.</p>
            <ul style={{ paddingLeft: 18 }} className="stack-sm p2">
              <li>Unlimited weekly meal plan refreshes &amp; meal swaps</li>
              <li>50 AI Coach messages per day</li>
              <li>15 Meal Photo Scans per day</li>
              <li>5 Blood Report explanations per month</li>
              <li>Instant access verification + automated reconciliation</li>
            </ul>

            {!state.user ? (
              <button type="button" className="btn btn--primary" onClick={() => navigate('/auth')}>
                Sign In to Test Pro Checkout →
              </button>
            ) : (
              <div className="stack-sm">
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => {
                    actions.processTestPayment('success');
                    navigate('/billing');
                  }}
                >
                  Pay ₹189 via Razorpay (Test Success)
                </button>
                <div className="row-wrap">
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => {
                      actions.processTestPayment('pending_reconcile');
                      navigate('/billing');
                    }}
                  >
                    Simulate Closed-Browser Reconciliation
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => actions.processTestPayment('fail')}
                  >
                    Simulate Failed Payment
                  </button>
                </div>
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
