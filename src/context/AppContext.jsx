import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { calculateTargets } from '../lib/healthEngine';
import { generateSevenDayPlan } from '../lib/indianFoods';
import { awardXpEvent, evaluateBadges, getTodayKey } from '../lib/gamification';

const STORAGE_KEY = 'fitmate_ai_state_v1';

const DEFAULT_STATE = {
  user: null, // { id, email, provider, emailVerified, role: 'user' | 'admin', ageConfirmed18Plus }
  consent: null, // { version: '1.1', healthData: true, aiProcessing: true, analytics: false, grantedAt }
  bloodReportConsent: false,
  onboarding: {
    step: 1,
    completed: false,
    blockedUnder18: false,
    answers: {
      name: '',
      age: '',
      sex: 'prefer_not_to_say',
      heightCm: '',
      weightKg: '',
      goal: 'lose',
      targetWeightKg: '',
      conditions: ['none'],
      dietType: 'vegetarian',
      allergies: ['none'],
      cuisines: ['North', 'Mixed'],
      budgetBand: 'moderate',
      activityLevel: 'light',
      wakeTime: '07:00',
      dinnerTime: '20:30',
    },
  },
  mealPlan: [],
  groceryChecked: {},
  mealLogs: [],
  waterLogs: [],
  activityLogs: [],
  weightLogs: [],
  checkIns: [],
  xpEvents: [],
  badges: [],
  streak: { current: 1, best: 1, lastActiveDate: null, restDayUsedThisWeek: false },
  chatMessages: [],
  coachMemories: [],
  reports: [],
  subscription: {
    plan: 'free', // 'free' | 'pro'
    status: 'inactive',
    priceInr: 189,
    renewalDate: null,
    cancelAtPeriodEnd: false,
    payments: [],
    refunds: [],
  },
  tickets: [],
  usage: {
    dateKey: getTodayKey(),
    coachMessages: 0,
    photoScans: 0,
    bloodReports: 0,
  },
  settings: {
    gamificationEnabled: true,
    reducedMotion: false,
    remindersEnabled: true,
    quietStart: '22:00',
    quietEnd: '07:00',
  },
  admin: {
    flaggedReplies: [],
    auditLogs: [],
    paymentMismatches: [],
    experimentFlags: {
      mascotOnboarding: true,
      gamificationCohort: true,
    },
  },
  analytics: [],
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STATE, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback to default state
    }
    return DEFAULT_STATE;
  });

  const [toast, setToast] = useState('');
  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota issues
    }
  }, [state]);

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(window.__fitmateToast);
    window.__fitmateToast = setTimeout(() => setToast(''), 3200);
  };

  // Strictly privacy-safe analytics (Section 18: NO health values or chat text!)
  const trackEvent = (name, props = {}) => {
    setState((prev) => ({
      ...prev,
      analytics: [
        {
          id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          name,
          props,
          at: new Date().toISOString(),
        },
        ...prev.analytics.slice(0, 99),
      ],
    }));
  };

  const targets = useMemo(() => {
    return calculateTargets(state.onboarding.answers);
  }, [state.onboarding.answers]);

  const todayKey = getTodayKey();

  const todaySummary = useMemo(() => {
    const mealsToday = state.mealLogs.filter((m) => m.dateKey === todayKey);
    const calories = mealsToday.reduce((s, m) => s + Number(m.calories || 0), 0);
    const protein = mealsToday.reduce((s, m) => s + Number(m.protein || 0), 0);
    const waterGlasses = state.waterLogs
      .filter((w) => w.dateKey === todayKey)
      .reduce((s, w) => s + Number(w.glasses || 0), 0);
    const activityMinutes = state.activityLogs
      .filter((a) => a.dateKey === todayKey)
      .reduce((s, a) => s + Number(a.minutes || 0), 0);
    const checkedInToday = state.checkIns.some((c) => c.dateKey === todayKey);
    const plannedMealsEaten = state.mealPlan
      .flatMap((d) => d.meals)
      .filter((m) => m.status === 'eaten').length;
    const totalXp = state.xpEvents.reduce((s, e) => s + e.xp, 0);

    return {
      mealsLogged: mealsToday.length,
      calories,
      protein,
      waterGlasses,
      activityMinutes,
      checkedInToday,
      plannedMealsEaten,
      totalXp,
    };
  }, [state, todayKey]);

  const actions = {
    showToast,
    trackEvent,

    signIn: ({ email, provider = 'email', role = 'user' }) => {
      const normalized = (email || 'demo@fitmate.in').trim().toLowerCase();
      setState((prev) => ({
        ...prev,
        user: {
          id: 'usr-' + btoa(normalized).slice(0, 8),
          email: normalized,
          provider,
          emailVerified: true,
          role,
          signedInAt: new Date().toISOString(),
        },
      }));
      trackEvent('login_succeeded', { provider });
    },

    signOut: () => {
      // FR-101: Clear session & private cached state on logout
      localStorage.removeItem(STORAGE_KEY);
      setState({ ...DEFAULT_STATE });
      showToast('Signed out safely. Local private data cleared.');
    },

    grantConsent: ({ healthData, aiProcessing, analytics }) => {
      setState((prev) => ({
        ...prev,
        consent: {
          version: '1.1',
          healthData: Boolean(healthData),
          aiProcessing: Boolean(aiProcessing),
          analytics: Boolean(analytics),
          grantedAt: new Date().toISOString(),
        },
      }));
      trackEvent('consent_granted', { version: '1.1', analytics: Boolean(analytics) });
    },

    grantBloodReportConsent: () => {
      setState((prev) => ({ ...prev, bloodReportConsent: true }));
    },

    updateOnboardingAnswer: (patch, nextStep) => {
      setState((prev) => {
        const answers = { ...prev.onboarding.answers, ...patch };
        const ageNum = Number(answers.age);
        const blockedUnder18 = answers.age !== '' && ageNum > 0 && ageNum < 18;
        if (blockedUnder18) {
          // FR-03: Store NO health data for under-18 users
          return {
            ...prev,
            onboarding: {
              ...DEFAULT_STATE.onboarding,
              blockedUnder18: true,
              step: prev.onboarding.step,
            },
          };
        }
        return {
          ...prev,
          onboarding: {
            ...prev.onboarding,
            blockedUnder18: false,
            step: typeof nextStep === 'number' ? nextStep : prev.onboarding.step,
            answers,
          },
        };
      });
    },

    completeOnboarding: () => {
      setState((prev) => {
        const answers = prev.onboarding.answers;
        const calc = calculateTargets(answers);
        const exclusions = prev.coachMemories.map((m) => m.exclusion).filter(Boolean);
        const plan = generateSevenDayPlan(answers, calc, exclusions);
        const xpRes = awardXpEvent(prev.xpEvents, {
          type: 'onboarding',
          sourceId: 'onboarding-v1',
          eatingDisorderMode: calc.safety.eatingDisorderSupportMode,
        });
        const nextBadges = evaluateBadges({
          onboardingDone: true,
          mealLogs: prev.mealLogs,
          activityLogs: prev.activityLogs,
          planDays: plan,
          existingBadges: prev.badges,
        });
        const initialWeightLogs =
          answers.weightKg && prev.weightLogs.length === 0
            ? [{ id: 'w-init', weightKg: Number(answers.weightKg), dateKey: getTodayKey(), loggedAt: new Date().toISOString() }]
            : prev.weightLogs;

        return {
          ...prev,
          onboarding: { ...prev.onboarding, completed: true, step: 16 },
          mealPlan: plan,
          weightLogs: initialWeightLogs,
          xpEvents: xpRes.events,
          badges: nextBadges,
          streak: { ...prev.streak, current: Math.max(1, prev.streak.current), best: Math.max(1, prev.streak.best), lastActiveDate: getTodayKey() },
        };
      });
      trackEvent('onboarding_completed', {});
      trackEvent('plan_generated', {});
    },

    regeneratePlan: () => {
      setState((prev) => {
        const calc = calculateTargets(prev.onboarding.answers);
        const exclusions = prev.coachMemories.map((m) => m.exclusion).filter(Boolean);
        const plan = generateSevenDayPlan(prev.onboarding.answers, calc, exclusions);
        return { ...prev, mealPlan: plan };
      });
      showToast('Meal plan refreshed to match your latest preferences.');
    },

    swapMealInPlan: (dayName, slot, newFood) => {
      setState((prev) => ({
        ...prev,
        mealPlan: prev.mealPlan.map((d) => {
          if (d.day !== dayName) return d;
          const meals = d.meals.map((m) =>
            m.slot === slot
              ? {
                  ...m,
                  foodId: newFood.id,
                  dish: newFood.name,
                  portion: newFood.portion,
                  calories: newFood.calories,
                  protein: newFood.protein,
                  carbs: newFood.carbs,
                  fat: newFood.fat,
                  ingredients: newFood.ingredients || [newFood.name],
                  reason: `Swapped to match your ${prev.onboarding.answers.dietType} plan within calorie range`,
                  status: 'planned',
                }
              : m
          );
          return {
            ...d,
            meals,
            totalCalories: meals.reduce((s, x) => s + x.calories, 0),
            totalProtein: meals.reduce((s, x) => s + x.protein, 0),
          };
        }),
      }));
      showToast(`Swapped ${slot} to ${newFood.name}!`);
    },

    markPlannedMeal: (dayName, slot, status) => {
      setState((prev) => {
        let eatenMeal = null;
        const mealPlan = prev.mealPlan.map((d) => {
          if (d.day !== dayName) return d;
          return {
            ...d,
            meals: d.meals.map((m) => {
              if (m.slot !== slot) return m;
              if (status === 'eaten') eatenMeal = m;
              return { ...m, status };
            }),
          };
        });

        let mealLogs = prev.mealLogs;
        let xpEvents = prev.xpEvents;
        if (status === 'eaten' && eatenMeal) {
          const logId = `plan-${dayName}-${slot}-${getTodayKey()}`;
          if (!mealLogs.some((l) => l.id === logId)) {
            mealLogs = [
              {
                id: logId,
                name: eatenMeal.dish,
                portion: eatenMeal.portion,
                calories: eatenMeal.calories,
                protein: eatenMeal.protein,
                carbs: eatenMeal.carbs,
                fat: eatenMeal.fat,
                slot,
                source: 'plan',
                dateKey: getTodayKey(),
                loggedAt: new Date().toISOString(),
              },
              ...mealLogs,
            ];
            const calc = calculateTargets(prev.onboarding.answers);
            xpEvents = awardXpEvent(xpEvents, {
              type: 'meal_log',
              sourceId: logId,
              eatingDisorderMode: calc.safety.eatingDisorderSupportMode,
            }).events;
          }
        }

        const badges = evaluateBadges({
          onboardingDone: prev.onboarding.completed,
          mealLogs,
          activityLogs: prev.activityLogs,
          planDays: mealPlan,
          existingBadges: prev.badges,
        });

        return { ...prev, mealPlan, mealLogs, xpEvents, badges };
      });
      trackEvent('plan_meal_marked', { status });
      if (status === 'eaten') showToast('Logged from your meal plan! Great habit.');
      else showToast('Marked skipped — no worries, zero penalty.');
    },

    toggleGroceryItem: (item) => {
      setState((prev) => ({
        ...prev,
        groceryChecked: { ...prev.groceryChecked, [item]: !prev.groceryChecked[item] },
      }));
    },

    logMeal: (entry) => {
      const id = `meal-${Date.now()}`;
      setState((prev) => {
        const nextLog = {
          id,
          ...entry,
          dateKey: getTodayKey(),
          loggedAt: new Date().toISOString(),
        };
        const mealLogs = [nextLog, ...prev.mealLogs];
        const calc = calculateTargets(prev.onboarding.answers);
        const xpRes = awardXpEvent(prev.xpEvents, {
          type: 'meal_log',
          sourceId: id,
          eatingDisorderMode: calc.safety.eatingDisorderSupportMode,
        });
        const badges = evaluateBadges({
          onboardingDone: prev.onboarding.completed,
          mealLogs,
          activityLogs: prev.activityLogs,
          planDays: prev.mealPlan,
          existingBadges: prev.badges,
        });
        return { ...prev, mealLogs, xpEvents: xpRes.events, badges };
      });
      trackEvent('meal_logged', { source: entry.source || 'search' });
      showToast(`Logged ${entry.name}!`);
    },

    deleteMealLog: (id) => {
      // Edge case (PRD 17): Deleting a log NEVER removes XP
      setState((prev) => ({
        ...prev,
        mealLogs: prev.mealLogs.filter((m) => m.id !== id),
      }));
      showToast('Meal entry removed (your earned XP stays intact).');
    },

    logWater: (glasses = 1) => {
      setState((prev) => ({
        ...prev,
        waterLogs: [
          { id: `w-${Date.now()}`, glasses, dateKey: getTodayKey(), loggedAt: new Date().toISOString() },
          ...prev.waterLogs,
        ],
      }));
      trackEvent('water_logged', {});
      showToast('+1 glass of water logged!');
    },

    logActivity: ({ type, minutes, steps }) => {
      const id = `act-${Date.now()}`;
      setState((prev) => {
        const activityLogs = [
          { id, type, minutes: Number(minutes), steps: Number(steps || 0), dateKey: getTodayKey(), loggedAt: new Date().toISOString() },
          ...prev.activityLogs,
        ];
        const xpRes = awardXpEvent(prev.xpEvents, {
          type: 'activity',
          sourceId: `act-${getTodayKey()}`,
        });
        const badges = evaluateBadges({
          onboardingDone: prev.onboarding.completed,
          mealLogs: prev.mealLogs,
          activityLogs,
          planDays: prev.mealPlan,
          existingBadges: prev.badges,
        });
        return { ...prev, activityLogs, xpEvents: xpRes.events, badges };
      });
      trackEvent('activity_logged', { type });
      showToast(`Logged ${minutes} mins of ${type}!`);
    },

    logWeight: (weightKg) => {
      const val = Number(weightKg);
      if (!val || val < 30 || val > 250) return;
      setState((prev) => ({
        ...prev,
        onboarding: {
          ...prev.onboarding,
          answers: { ...prev.onboarding.answers, weightKg: String(val) },
        },
        weightLogs: [
          ...prev.weightLogs,
          { id: `wt-${Date.now()}`, weightKg: val, dateKey: getTodayKey(), loggedAt: new Date().toISOString() },
        ],
      }));
      trackEvent('weight_logged', {});
      showToast('Weight recorded privately.');
    },

    submitCheckIn: ({ mood, adherence, note }) => {
      const dateKey = getTodayKey();
      setState((prev) => {
        const checkIns = [
          { id: `ci-${dateKey}`, mood, adherence, note, dateKey, createdAt: new Date().toISOString() },
          ...prev.checkIns.filter((c) => c.dateKey !== dateKey),
        ];
        const xpRes = awardXpEvent(prev.xpEvents, {
          type: 'check_in',
          sourceId: `ci-${dateKey}`,
        });
        return { ...prev, checkIns, xpEvents: xpRes.events };
      });
      trackEvent('checkin_completed', {});
      showToast('Evening check-in saved! Rest well tonight.');
    },

    addChatTurn: (userMsg, botReply) => {
      setState((prev) => {
        const today = getTodayKey();
        const usage =
          prev.usage.dateKey === today
            ? { ...prev.usage, coachMessages: prev.usage.coachMessages + 1 }
            : { dateKey: today, coachMessages: 1, photoScans: 0, bloodReports: prev.usage.bloodReports };

        const newMemories = botReply.newMemory
          ? [{ id: `mem-${Date.now()}`, ...botReply.newMemory }, ...prev.coachMemories]
          : prev.coachMemories;

        return {
          ...prev,
          usage,
          coachMemories: newMemories,
          chatMessages: [
            ...prev.chatMessages,
            { id: `u-${Date.now()}`, role: 'user', content: userMsg, createdAt: new Date().toISOString() },
            {
              id: `b-${Date.now() + 1}`,
              role: 'assistant',
              content: botReply.reply,
              expression: botReply.expression || 'happy',
              safetyCategory: botReply.safetyCategory || null,
              showDoctorPrompt: Boolean(botReply.showDoctorPrompt),
              showHumanSupport: Boolean(botReply.showHumanSupport),
              rating: null,
              flagged: false,
              createdAt: new Date().toISOString(),
            },
          ],
        };
      });
      trackEvent('coach_message_sent', {});
    },

    rateOrFlagMessage: (msgId, { rating, flagged }) => {
      setState((prev) => {
        let flaggedMsg = null;
        const chatMessages = prev.chatMessages.map((m) => {
          if (m.id !== msgId) return m;
          const updated = {
            ...m,
            rating: rating !== undefined ? rating : m.rating,
            flagged: flagged !== undefined ? flagged : m.flagged,
          };
          if (flagged) flaggedMsg = updated;
          return updated;
        });

        const flaggedReplies = flaggedMsg
          ? [{ id: msgId, snippet: flaggedMsg.content.slice(0, 140), at: new Date().toISOString(), status: 'open' }, ...prev.admin.flaggedReplies]
          : prev.admin.flaggedReplies;

        return {
          ...prev,
          chatMessages,
          admin: { ...prev.admin, flaggedReplies },
        };
      });
      trackEvent('coach_reply_rated', { flagged: Boolean(flagged) });
      if (flagged) showToast('Reported to our safety review team. Thank you.');
    },

    removeMemory: (memId) => {
      setState((prev) => ({
        ...prev,
        coachMemories: prev.coachMemories.filter((m) => m.id !== memId),
      }));
      showToast('Preference removed from Coach memory.');
    },

    incrementPhotoScanUsage: () => {
      setState((prev) => {
        const today = getTodayKey();
        const usage =
          prev.usage.dateKey === today
            ? { ...prev.usage, photoScans: prev.usage.photoScans + 1 }
            : { dateKey: today, coachMessages: 0, photoScans: 1, bloodReports: prev.usage.bloodReports };
        return { ...prev, usage };
      });
    },

    saveBloodReport: (report) => {
      setState((prev) => ({
        ...prev,
        reports: [report, ...prev.reports],
        usage: { ...prev.usage, bloodReports: prev.usage.bloodReports + 1 },
      }));
      trackEvent('report_uploaded', {});
    },

    deleteBloodReport: (id) => {
      setState((prev) => ({
        ...prev,
        reports: prev.reports.filter((r) => r.id !== id),
      }));
      showToast('Blood report, extracted values, and explanation permanently deleted.');
    },

    // Razorpay TEST MODE checkout & reconciliation (PRD Module 8)
    processTestPayment: (mode = 'success') => {
      const paymentId = 'pay_test_' + Math.floor(100000 + Math.random() * 900000);
      const nextMonth = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

      if (mode === 'fail') {
        setState((prev) => ({
          ...prev,
          subscription: {
            ...prev.subscription,
            payments: [
              { id: paymentId, amount: 189, status: 'failed', mode: 'test', date: new Date().toISOString() },
              ...prev.subscription.payments,
            ],
          },
        }));
        trackEvent('payment_failed', { mode: 'test' });
        showToast('Test payment failed — no charge made. You can retry anytime.');
        return { ok: false, paymentId };
      }

      if (mode === 'pending_reconcile') {
        const ticketNo = 'FM-' + Math.floor(10000 + Math.random() * 89999);
        setState((prev) => ({
          ...prev,
          subscription: {
            ...prev.subscription,
            status: 'activating',
            payments: [
              { id: paymentId, amount: 189, status: 'paid_unactivated', mode: 'test', date: new Date().toISOString() },
              ...prev.subscription.payments,
            ],
          },
          tickets: [
            {
              id: ticketNo,
              category: 'Payment Activation',
              subject: `Auto-reconciliation for ${paymentId}`,
              status: 'open',
              dueText: 'Within 24 hours',
              messages: [
                { sender: 'system', text: `Payment ${paymentId} received in test mode. Activation reconciliation queued automatically.`, at: new Date().toISOString() },
              ],
            },
            ...prev.tickets,
          ],
          admin: {
            ...prev.admin,
            paymentMismatches: [
              { id: paymentId, userEmail: prev.user?.email || 'demo', status: 'needs_reconcile', at: new Date().toISOString() },
              ...prev.admin.paymentMismatches,
            ],
          },
        }));
        showToast(`Payment received — activating! Support ticket ${ticketNo} created automatically.`);
        return { ok: 'pending', paymentId, ticketNo };
      }

      setState((prev) => ({
        ...prev,
        subscription: {
          ...prev.subscription,
          plan: 'pro',
          status: 'active',
          renewalDate: nextMonth,
          cancelAtPeriodEnd: false,
          payments: [
            { id: paymentId, amount: 189, status: 'verified', mode: 'test', date: new Date().toISOString() },
            ...prev.subscription.payments,
          ],
        },
      }));
      trackEvent('payment_succeeded', { mode: 'test' });
      trackEvent('access_activated', { plan: 'pro' });
      showToast('FitMate Pro activated (Test Mode)! Receipt saved in Billing.');
      return { ok: true, paymentId };
    },

    restoreAccess: () => {
      setState((prev) => {
        const paid = prev.subscription.payments.find(
          (p) => p.status === 'paid_unactivated' || p.status === 'verified'
        );
        if (!paid) return prev;
        const nextMonth = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
        return {
          ...prev,
          subscription: {
            ...prev.subscription,
            plan: 'pro',
            status: 'active',
            renewalDate: prev.subscription.renewalDate || nextMonth,
            payments: prev.subscription.payments.map((p) =>
              p.id === paid.id ? { ...p, status: 'verified' } : p
            ),
          },
          admin: {
            ...prev.admin,
            paymentMismatches: prev.admin.paymentMismatches.map((m) =>
              m.id === paid.id ? { ...m, status: 'reconciled' } : m
            ),
            auditLogs: [
              { id: `aud-${Date.now()}`, action: `Reconciled payment ${paid.id}`, at: new Date().toISOString() },
              ...prev.admin.auditLogs,
            ],
          },
        };
      });
      showToast('Payment rechecked! Pro access restored.');
    },

    cancelSubscription: () => {
      setState((prev) => ({
        ...prev,
        subscription: { ...prev.subscription, cancelAtPeriodEnd: true },
      }));
      trackEvent('subscription_cancelled', {});
      showToast('Subscription cancelled. Pro access continues until your current period ends.');
    },

    requestRefund: (paymentId, reason) => {
      const refundId = 'RF-' + Math.floor(10000 + Math.random() * 89999);
      setState((prev) => ({
        ...prev,
        subscription: {
          ...prev.subscription,
          refunds: [
            { id: refundId, paymentId, reason, status: 'requested', requestedAt: new Date().toISOString() },
            ...prev.subscription.refunds,
          ],
        },
      }));
      trackEvent('refund_requested', {});
      showToast(`Refund request ${refundId} submitted — decision within 3 working days.`);
    },

    createTicket: ({ category, subject, body }) => {
      const id = 'FM-' + Math.floor(10000 + Math.random() * 89999);
      setState((prev) => ({
        ...prev,
        tickets: [
          {
            id,
            category,
            subject,
            status: 'open',
            dueText: 'First human reply within 24 hours',
            accountContext: {
              plan: prev.subscription.plan,
              lastPaymentId: prev.subscription.payments[0]?.id || 'none',
            },
            messages: [{ sender: 'user', text: body, at: new Date().toISOString() }],
          },
          ...prev.tickets,
        ],
      }));
      trackEvent('ticket_created', { category });
      showToast(`Ticket ${id} created — human reply within 24 hours.`);
      return id;
    },

    replyToTicket: (ticketId, text, sender = 'user', nextStatus = null) => {
      setState((prev) => ({
        ...prev,
        tickets: prev.tickets.map((t) =>
          t.id === ticketId
            ? {
                ...t,
                status: nextStatus || t.status,
                messages: [...t.messages, { sender, text, at: new Date().toISOString() }],
              }
            : t
        ),
        admin:
          sender === 'admin'
            ? {
                ...prev.admin,
                auditLogs: [
                  { id: `aud-${Date.now()}`, action: `Admin replied to ${ticketId} (${nextStatus || 'open'})`, at: new Date().toISOString() },
                  ...prev.admin.auditLogs,
                ],
              }
            : prev.admin,
      }));
    },

    decideRefund: (refundId, status) => {
      setState((prev) => ({
        ...prev,
        subscription: {
          ...prev.subscription,
          refunds: prev.subscription.refunds.map((r) =>
            r.id === refundId ? { ...r, status, decidedAt: new Date().toISOString() } : r
          ),
        },
        admin: {
          ...prev.admin,
          auditLogs: [
            { id: `aud-${Date.now()}`, action: `Refund ${refundId} marked ${status}`, at: new Date().toISOString() },
            ...prev.admin.auditLogs,
          ],
        },
      }));
      showToast(`Refund ${refundId} marked ${status}.`);
    },

    updateSettings: (patch) => {
      setState((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...patch },
      }));
    },

    toggleAdminRole: () => {
      setState((prev) => ({
        ...prev,
        user: prev.user
          ? { ...prev.user, role: prev.user.role === 'admin' ? 'user' : 'admin' }
          : prev.user,
      }));
    },

    toggleExperimentFlag: (key) => {
      setState((prev) => ({
        ...prev,
        admin: {
          ...prev.admin,
          experimentFlags: {
            ...prev.admin.experimentFlags,
            [key]: !prev.admin.experimentFlags[key],
          },
        },
      }));
    },

    exportUserDataJson: () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fitmate-data-export-${getTodayKey()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('Your FitMate data JSON has been downloaded.');
    },

    deleteAccount: () => {
      localStorage.removeItem(STORAGE_KEY);
      setState({ ...DEFAULT_STATE });
      showToast('Your profile, logs, chats, and reports have been deleted.');
    },
  };

  return (
    <AppContext.Provider
      value={{ state, targets, todaySummary, todayKey, toast, isOffline, actions }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
