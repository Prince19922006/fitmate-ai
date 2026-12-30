import React, { useCallback, useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import AppShell from './components/AppShell';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import ConsentPage from './pages/ConsentPage';
import OnboardingPage from './pages/OnboardingPage';
import PlanRevealPage from './pages/PlanRevealPage';
import TodayPage from './pages/TodayPage';
import MealPlanPage from './pages/MealPlanPage';
import LogHubPage from './pages/LogHubPage';
import LogMealPage from './pages/LogMealPage';
import PhotoScanPage from './pages/PhotoScanPage';
import CheckInPage from './pages/CheckInPage';
import CoachPage from './pages/CoachPage';
import ProgressPage from './pages/ProgressPage';
import ReportsPage from './pages/ReportsPage';
import PricingBillingPage from './pages/PricingBillingPage';
import SupportPage from './pages/SupportPage';
import MeSettingsPage from './pages/MeSettingsPage';
import AdminPage from './pages/AdminPage';
import PublicPages from './pages/PublicPages';

const PUBLIC_ROUTES = new Set([
  '/',
  '/about',
  '/why-we-started',
  '/contact',
  '/careers',
  '/sitemap',
  '/privacy',
  '/terms',
  '/refunds',
  '/pricing',
]);

const PROTECTED_ROUTES = new Set([
  '/consent',
  '/onboarding',
  '/plan-ready',
  '/today',
  '/plan',
  '/log',
  '/log/meal',
  '/log/scan',
  '/check-in',
  '/coach',
  '/progress',
  '/achievements',
  '/reports',
  '/billing',
  '/support',
  '/me',
  '/settings',
  '/admin',
]);

const ROUTE_TITLES = {
  '/': 'FitMate AI — Gentle, Personalised Indian Weight-Loss Companion',
  '/auth': 'Sign In | FitMate AI',
  '/consent': 'Privacy Consent | FitMate AI',
  '/onboarding': 'Meet FitMate | FitMate AI',
  '/plan-ready': 'Your Personalised Plan | FitMate AI',
  '/today': 'Today | FitMate AI',
  '/plan': '7-Day Indian Meal Plan | FitMate AI',
  '/log': 'Quick Log | FitMate AI',
  '/log/meal': 'Log Meal | FitMate AI',
  '/log/scan': 'Meal Photo Scan | FitMate AI',
  '/check-in': 'Evening Check-in | FitMate AI',
  '/coach': 'AI Wellness Coach | FitMate AI',
  '/progress': 'Progress | FitMate AI',
  '/achievements': 'Achievements & Streaks | FitMate AI',
  '/reports': 'Blood Reports | FitMate AI',
  '/pricing': 'Pricing — Free vs Pro (₹189/mo) | FitMate AI',
  '/billing': 'Billing & Refunds | FitMate AI',
  '/support': 'Help & Human Support | FitMate AI',
  '/me': 'Me | FitMate AI',
  '/settings': 'Settings & Privacy | FitMate AI',
  '/admin': 'Admin Console | FitMate AI',
  '/about': 'About Us | FitMate AI',
  '/why-we-started': 'Why We Started | FitMate AI',
  '/contact': 'Contact Us | FitMate AI',
  '/careers': 'Careers | FitMate AI',
  '/sitemap': 'Sitemap | FitMate AI',
  '/privacy': 'Privacy Policy | FitMate AI',
  '/terms': 'Terms of Use | FitMate AI',
  '/refunds': 'Refund Policy | FitMate AI',
};

function readHashPath() {
  const h = (window.location.hash || '').replace(/^#/, '');
  return h.startsWith('/') ? h : '/';
}

function RouterContent() {
  const { state } = useApp();
  const [path, setPath] = useState(readHashPath);
  const [deferredDestination, setDeferredDestination] = useState(null);

  const navigate = useCallback((nextPath) => {
    const clean = nextPath.startsWith('/') ? nextPath : `/${nextPath}`;
    if (window.location.hash !== `#${clean}`) {
      window.location.hash = `#${clean}`;
    }
    setPath(clean);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const onHash = () => {
      setPath(readHashPath());
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Resolve route guards (FR-04, FR-107, FR-108 deferred destination)
  let effectivePath = path;
  if (PROTECTED_ROUTES.has(path) && !state.user) {
    if (!deferredDestination) setDeferredDestination(path);
    effectivePath = '/auth';
  } else if (state.user && PROTECTED_ROUTES.has(path)) {
    if (!state.consent && path !== '/consent' && path !== '/support') {
      effectivePath = '/consent';
    } else if (state.consent && !state.onboarding.completed && !['/onboarding', '/support', '/settings'].includes(path)) {
      effectivePath = '/onboarding';
    }
  }

  const isPublic = PUBLIC_ROUTES.has(effectivePath);
  const isKnown = isPublic || PROTECTED_ROUTES.has(effectivePath) || effectivePath === '/auth';
  const finalPath = isKnown ? effectivePath : '/404';

  // Update SEO title & robots noindex on signed-in/admin routes (FR-93, FR-95)
  useEffect(() => {
    document.title = ROUTE_TITLES[finalPath] || 'Page Not Found | FitMate AI';
    const robots = document.querySelector('meta[name="robots"]');
    if (robots) {
      robots.setAttribute('content', isPublic ? 'index, follow' : 'noindex, nofollow');
    }
  }, [finalPath, isPublic]);

  const renderScreen = () => {
    switch (finalPath) {
      case '/':
        return <LandingPage navigate={navigate} />;
      case '/auth':
        return (
          <AuthPage
            navigate={(target) => {
              const dest = deferredDestination && target === '/consent' ? '/consent' : target;
              navigate(dest);
            }}
          />
        );
      case '/consent':
        return <ConsentPage navigate={navigate} />;
      case '/onboarding':
        return <OnboardingPage navigate={navigate} />;
      case '/plan-ready':
        return (
          <PlanRevealPage
            navigate={(target) => {
              if (deferredDestination && !['/consent', '/onboarding'].includes(deferredDestination)) {
                const d = deferredDestination;
                setDeferredDestination(null);
                navigate(d);
              } else {
                navigate(target);
              }
            }}
          />
        );
      case '/today':
        return <TodayPage navigate={navigate} />;
      case '/plan':
        return <MealPlanPage navigate={navigate} />;
      case '/log':
        return <LogHubPage navigate={navigate} />;
      case '/log/meal':
        return <LogMealPage navigate={navigate} />;
      case '/log/scan':
        return <PhotoScanPage navigate={navigate} />;
      case '/check-in':
        return <CheckInPage navigate={navigate} />;
      case '/coach':
        return <CoachPage navigate={navigate} />;
      case '/progress':
        return <ProgressPage mode="progress" navigate={navigate} />;
      case '/achievements':
        return <ProgressPage mode="achievements" navigate={navigate} />;
      case '/reports':
        return <ReportsPage />;
      case '/pricing':
        return <PricingBillingPage mode="pricing" navigate={navigate} />;
      case '/billing':
        return <PricingBillingPage mode="billing" navigate={navigate} />;
      case '/support':
        return <SupportPage />;
      case '/me':
        return <MeSettingsPage mode="me" navigate={navigate} />;
      case '/settings':
        return <MeSettingsPage mode="settings" navigate={navigate} />;
      case '/admin':
        return <AdminPage navigate={navigate} />;
      default:
        return <PublicPages page={finalPath} navigate={navigate} />;
    }
  };

  return (
    <AppShell
      path={finalPath}
      navigate={navigate}
      isAppScreen={!isPublic && finalPath !== '/404'}
      pageTitle={(ROUTE_TITLES[finalPath] || '').split('|')[0].trim()}
    >
      {renderScreen()}
    </AppShell>
  );
}

export default function App() {
  return (
    <AppProvider>
      <RouterContent />
    </AppProvider>
  );
}
