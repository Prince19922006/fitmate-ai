import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import FitMateMascot from '../components/FitMateMascot';

export default function AuthPage({ navigate, returnTo }) {
  const { actions } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age18, setAge18] = useState(true);
  const [mode, setMode] = useState('signin'); // 'signin' | 'reset'
  const [resetSent, setResetSent] = useState(false);
  const [error, setError] = useState('');

  const completeSignIn = (chosenEmail, provider, role = 'user') => {
    if (!age18) {
      setError('FitMate AI is only available for adults aged 18 and above. No health data has been saved.');
      return;
    }
    actions.signIn({ email: chosenEmail, provider, role });
    navigate(returnTo || '/consent');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'reset') {
      if (!email.includes('@')) {
        setError('Please enter your email address to receive a one-time reset link.');
        return;
      }
      setError('');
      setResetSent(true);
      actions.showToast('One-time password reset link simulated for ' + email);
      return;
    }
    if (!email.includes('@') || password.length < 4) {
      setError('Please enter a valid email and password (4+ chars) to continue.');
      return;
    }
    setError('');
    completeSignIn(email, 'email');
  };

  return (
    <div className="app-column stack-md">
      <div className="card stack-md" style={{ padding: 24 }}>
        <div className="row-wrap">
          <FitMateMascot expression="happy" size={64} />
          <div>
            <h1>{mode === 'signin' ? 'Sign in to FitMate AI' : 'Reset your password'}</h1>
            <p className="p3">Your progress, meal plan, and chat stay private to your account.</p>
          </div>
        </div>

        <label className="option-tile" style={{ background: 'var(--color-primary-soft)', borderColor: 'var(--color-primary)' }}>
          <span>I confirm I am 18 years or older</span>
          <input
            type="checkbox"
            checked={age18}
            onChange={(e) => {
              setAge18(e.target.checked);
              setError('');
            }}
            style={{ width: 22, height: 22 }}
          />
        </label>

        {mode === 'signin' && (
          <button
            type="button"
            className="btn btn--secondary"
            style={{ width: '100%' }}
            onClick={() => completeSignIn('arjun.sharma@gmail.com', 'google')}
          >
            Continue with Google (Instant Local Demo)
          </button>
        )}

        <form onSubmit={handleSubmit} className="stack-sm">
          <label className="p3" htmlFor="auth-email" style={{ fontWeight: 600 }}>Email address</label>
          <input
            id="auth-email"
            type="email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />

          {mode === 'signin' && (
            <>
              <label className="p3" htmlFor="auth-pass" style={{ fontWeight: 600 }}>Password</label>
              <input
                id="auth-pass"
                type="password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </>
          )}

          {error && <div className="safety-banner p3">{error}</div>}
          {resetSent && (
            <div className="card card--green p3">
              Reset link dispatched (single-use simulated in local MVP). You can return to sign in.
            </div>
          )}

          <button type="submit" className="btn btn--primary" style={{ width: '100%', marginTop: 6 }}>
            {mode === 'signin' ? 'Sign In / Create Account' : 'Send One-Time Reset Link'}
          </button>
        </form>

        <div className="row-between">
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={() => {
              setMode(mode === 'signin' ? 'reset' : 'signin');
              setError('');
              setResetSent(false);
            }}
          >
            {mode === 'signin' ? 'Forgot password?' : '← Back to Sign In'}
          </button>
          <button
            type="button"
            className="btn btn--indigo btn--sm"
            onClick={() => completeSignIn('admin@fitmate.in', 'email', 'admin')}
          >
            Sign in as Admin (QA)
          </button>
        </div>
      </div>
    </div>
  );
}
