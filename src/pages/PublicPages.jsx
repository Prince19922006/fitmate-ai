import React, { useState } from 'react';
import { COPY } from '../i18n/en';
import { useApp } from '../context/AppContext';
import FitMateMascot from '../components/FitMateMascot';

export default function PublicPages({ page, navigate }) {
  const { actions } = useApp();
  const [contact, setContact] = useState({ name: '', email: '', message: '' });
  const [sentAt, setSentAt] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  if (page === '/contact') {
    const handleContact = (e) => {
      e.preventDefault();
      if (Date.now() - sentAt < 5000) {
        actions.showToast('Please wait a few seconds before sending another message.');
        return;
      }
      if (!contact.name.trim() || !contact.email.includes('@') || !contact.message.trim()) return;
      setSentAt(Date.now());
      setConfirmed(true);
      actions.trackEvent('contact_submitted', {});
      setContact({ name: '', email: '', message: '' });
    };

    return (
      <div className="public-container" style={{ paddingTop: 28 }}>
        <div className="card stack-md" style={{ maxWidth: 680, margin: '0 auto', padding: 28 }}>
          <h1>Contact Us</h1>
          <p className="p2">
            Have a question about FitMate AI, partnerships, or privacy? Email us at{' '}
            <strong>{COPY.placeholders.contactEmail}</strong> or send a note below.
          </p>
          {confirmed && (
            <div className="card card--green p2">
              Thank you! Your message has been received. A human will respond within 24 working hours.
            </div>
          )}
          <form onSubmit={handleContact} className="stack-sm">
            <label className="p3" htmlFor="ct-name">Name</label>
            <input id="ct-name" className="input" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} required />
            <label className="p3" htmlFor="ct-email">Email</label>
            <input id="ct-email" type="email" className="input" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} required />
            <label className="p3" htmlFor="ct-msg">Message</label>
            <textarea id="ct-msg" className="textarea" rows="4" value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} required />
            <button type="submit" className="btn btn--primary" style={{ width: 'fit-content' }}>Send Message →</button>
          </form>
        </div>
      </div>
    );
  }

  if (page === '/sitemap') {
    return (
      <div className="public-container" style={{ paddingTop: 28 }}>
        <div className="card stack-md" style={{ maxWidth: 680, margin: '0 auto', padding: 28 }}>
          <h1>Sitemap</h1>
          <p className="p2">Human-readable index of FitMate AI’s public pages (signed-in and admin routes are private and marked noindex).</p>
          <div className="stack-sm">
            {[
              { path: '/', label: 'Home / Landing' },
              { path: '/about', label: 'About Us' },
              { path: '/why-we-started', label: 'Why We Started' },
              { path: '/pricing', label: 'Pricing (Free vs Pro)' },
              { path: '/contact', label: 'Contact Us' },
              { path: '/careers', label: 'Careers' },
              { path: '/privacy', label: 'Privacy Policy' },
              { path: '/terms', label: 'Terms of Use' },
              { path: '/refunds', label: 'Refund Policy' },
            ].map((l) => (
              <a
                key={l.path}
                href={`#${l.path}`}
                className="option-tile"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(l.path);
                }}
              >
                <span>{l.label}</span>
                <span className="p3">{l.path}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (page === '/404') {
    return (
      <div className="public-container" style={{ paddingTop: 48 }}>
        <div className="card stack-md" style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center', padding: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <FitMateMascot expression="thinking" size={92} />
          </div>
          <h1>We couldn’t find that page</h1>
          <p className="p2">The link may have moved, or the address may have a small typo.</p>
          <div>
            <button type="button" className="btn btn--primary" onClick={() => navigate('/')}>
              Return to FitMate Home →
            </button>
          </div>
        </div>
      </div>
    );
  }

  const PAGES = {
    '/about': {
      h1: 'About FitMate AI',
      lead: 'A warm, science-grounded Indian wellness companion built around home-cooked food and daily consistency.',
      sections: [
        { h2: 'Who we are', body: COPY.placeholders.companyStory },
        { h2: 'Our core promise', body: 'Engagement, personalisation and consistency, without pressure or shame. Every recommendation explains why it fits, respects safe calorie floors in code, and directs medical questions to a qualified doctor.' },
      ],
    },
    '/why-we-started': {
      h1: 'Why We Started',
      lead: 'Most diet apps fail busy Indian adults because they ignore everyday home food, rely on guilt, and make support impossible when billing goes wrong.',
      sections: [
        { h2: 'The problem we saw', body: 'Working adults in urban India often abandon wellness apps in week one when logging feels like a chore or diet charts ignore dal, roti, sabzi, idli, and family cooking.' },
        { h2: 'Our founding principle', body: COPY.placeholders.companyStory },
      ],
    },
    '/careers': {
      h1: 'Careers at FitMate AI',
      lead: 'Building thoughtful, safe, human-first wellness software for India.',
      sections: [
        { h2: 'Open roles', body: COPY.placeholders.careers },
      ],
    },
    '/privacy': {
      h1: 'Privacy Policy',
      lead: 'Designed around India’s Digital Personal Data Protection (DPDP) Act principles.',
      sections: [
        { h2: 'Explicit consent & data minimisation', body: 'No health profile field is collected before you give versioned, timestamped consent. Blood reports require a separate consent step. Users under 18 are not permitted and zero health data is stored for them.' },
        { h2: 'Your rights: Export & Delete', body: 'You can download all your FitMate data as JSON or permanently delete your profile, logs, chats, and uploaded blood reports from Settings at any time.' },
      ],
    },
    '/terms': {
      h1: 'Terms of Use',
      lead: 'Clear, plain-language terms for using FitMate AI.',
      sections: [
        { h2: 'Wellness guidance, not medical advice', body: COPY.disclaimers.wellness },
        { h2: 'Subscriptions & billing clarity', body: 'Pro is priced at ₹189/month (currently in Razorpay Test Mode). Auto-renewal terms and 2-step cancellation are displayed clearly before checkout.' },
      ],
    },
    '/refunds': {
      h1: 'Refund Policy',
      lead: 'Transparent self-service refund requests with clear status tracking.',
      sections: [
        { h2: 'How refunds work', body: 'You can request a refund directly from Billing within the 7-day policy window. Decisions are communicated within 3 working days, and you can track status (requested, in review, approved, rejected, or processed) right inside the app.' },
        { h2: 'Payment activation guarantee', body: 'If a payment succeeds but Pro does not activate immediately, use "Restore Access" or tap "Talk to a human" — our automated reconciliation also verifies and fixes mismatches.' },
      ],
    },
  };

  const content = PAGES[page] || PAGES['/about'];

  return (
    <div className="public-container" style={{ paddingTop: 28 }}>
      <article className="card stack-md" style={{ maxWidth: 760, margin: '0 auto', padding: 28 }}>
        <h1>{content.h1}</h1>
        <p className="p1">{content.lead}</p>
        {content.sections.map((s) => (
          <section key={s.h2} className="stack-sm">
            <h2>{s.h2}</h2>
            <p className="p2">{s.body}</p>
          </section>
        ))}
        <div className="row-wrap" style={{ marginTop: 8 }}>
          <button type="button" className="btn btn--primary btn--sm" onClick={() => navigate('/auth')}>
            Try FitMate AI →
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => navigate('/')}>
            Back to Home
          </button>
        </div>
      </article>
    </div>
  );
}
