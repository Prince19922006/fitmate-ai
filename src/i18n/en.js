/**
 * Single translation file (PRD Section 7.4 & Hard Rule #11)
 * Keeps all UI copy centralized so Hindi (Devanagari) can be added cleanly.
 */
export const COPY = {
  brand: {
    name: 'FitMate AI',
    tagline: 'Engagement, personalisation and consistency, without pressure or shame.',
    positioning: 'A personal wellness companion built for Indian home food — not a rigid calorie counter.',
  },
  nav: {
    public: [
      { path: '/about', label: 'About Us' },
      { path: '/why-we-started', label: 'Why We Started' },
      { path: '/pricing', label: 'Pricing' },
      { path: '/careers', label: 'Careers' },
      { path: '/contact', label: 'Contact Us' },
    ],
    footer: [
      { path: '/about', label: 'About Us' },
      { path: '/why-we-started', label: 'Why We Started' },
      { path: '/contact', label: 'Contact Us' },
      { path: '/careers', label: 'Careers' },
      { path: '/sitemap', label: 'Sitemap' },
      { path: '/privacy', label: 'Privacy' },
      { path: '/terms', label: 'Terms' },
      { path: '/refunds', label: 'Refunds' },
    ],
    bottomTabs: [
      { path: '/today', label: 'Today', icon: 'home' },
      { path: '/plan', label: 'Plan', icon: 'plan' },
      { path: '/log', label: 'Log', icon: 'plus', highlight: true },
      { path: '/coach', label: 'Coach', icon: 'coach' },
      { path: '/me', label: 'Me', icon: 'me' },
    ],
  },
  mascotLines: {
    welcome: "Hi! I'm FitMate. Let's start your wellness journey!",
    missedDays: 'Good to see you. Shall we start with one small thing today?',
    overTarget: 'One meal does not decide your week. Here is an easy next one.',
    achievement: 'Three days of logging. That is a habit forming!',
    safety: 'This one is for a doctor. I can help you prepare questions.',
    freshStart: 'Fresh start today! Your best streak and all your XP are right here.',
  },
  disclaimers: {
    wellness:
      'FitMate AI is a personal wellness companion, not a medical service. It does not diagnose conditions, prescribe medicine, or replace a qualified doctor or registered dietitian.',
    foodValues:
      'Household portion nutrition values are realistic estimates pending final verification by a qualified Indian nutritionist.',
    testPayments:
      'Payments are running in Razorpay TEST MODE. No real money is charged.',
  },
  placeholders: {
    companyStory:
      '[Placeholder: Replace with verified FitMate AI company story and founders before public launch.]',
    careers: 'No openings right now. [Placeholder: Add verified roles when hiring begins.]',
    contactEmail: 'support@fitmate-placeholder.in',
  },
};
