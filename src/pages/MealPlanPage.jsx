import React, { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { getSwapAlternatives } from '../lib/indianFoods';
import { COPY } from '../i18n/en';

export default function MealPlanPage() {
  const { state, actions } = useApp();
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [view, setView] = useState('day');
  const [swappingMeal, setSwappingMeal] = useState(null);

  const plan = state.mealPlan || [];
  const activeDay = plan[selectedDayIdx] || plan[0];
  const exclusions = state.coachMemories.map((m) => m.exclusion).filter(Boolean);

  const groceryGroups = useMemo(() => {
    const items = new Set();
    plan.forEach((d) =>
      d.meals.forEach((m) => (m.ingredients || []).forEach((ing) => items.add(ing)))
    );
    const list = Array.from(items).sort();
    return [
      { title: 'Grains, dals and staples', items: list.filter((i) => /dal|rice|poha|wheat|roti|jowar|ragi|millet|oat|chana|rajma|besan|sooji|rava/i.test(i)) },
      { title: 'Proteins and dairy', items: list.filter((i) => /paneer|curd|egg|chicken|fish|tofu|soya|buttermilk/i.test(i)) },
      { title: 'Fresh produce and pantry', items: list.filter((i) => !/dal|rice|poha|wheat|roti|jowar|ragi|millet|oat|chana|rajma|besan|sooji|rava|paneer|curd|egg|chicken|fish|tofu|soya|buttermilk/i.test(i)) },
    ].filter((g) => g.items.length > 0);
  }, [plan]);

  if (!activeDay) {
    return (
      <div className="app-column">
        <div className="card stack-md">
          <h1>No meal plan yet</h1>
          <p className="p2">Tap below to generate your personalised 7-day Indian plan.</p>
          <button type="button" className="btn btn--primary" onClick={() => actions.regeneratePlan()}>
            Generate 7-day plan
          </button>
        </div>
      </div>
    );
  }

  const swapOptions = swappingMeal
    ? getSwapAlternatives(swappingMeal, state.onboarding.answers, exclusions)
    : [];

  return (
    <div className="app-column stack-md">
      <div className="row-between">
        <div>
          <h1>7-day Indian meal plan</h1>
          <p className="p3">
            Diet: <strong>{state.onboarding.answers.dietType.replace('_', '-')}</strong> · {COPY.disclaimers.foodValues}
          </p>
        </div>
      </div>

      {/* Connected Segmented View Control + Refresh */}
      <div className="row-between">
        <div className="segmented" role="tablist" aria-label="Meal plan view">
          {[
            { id: 'day', label: 'Day' },
            { id: 'week', label: 'Week' },
            { id: 'grocery', label: 'Grocery list' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={view === tab.id}
              className="segmented-tab"
              onClick={() => setView(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button type="button" className="btn btn--secondary btn--sm" onClick={() => actions.regeneratePlan()}>
          Weekly refresh
        </button>
      </div>

      {view === 'day' && (
        <>
          <div className="segmented" role="tablist" aria-label="Choose day of week" style={{ width: '100%', justifyContent: 'space-between' }}>
            {plan.map((d, i) => (
              <button
                key={d.day}
                type="button"
                role="tab"
                aria-selected={i === selectedDayIdx}
                className="segmented-tab"
                style={{ padding: '6px 10px', flex: 1 }}
                onClick={() => {
                  setSelectedDayIdx(i);
                  setSwappingMeal(null);
                }}
              >
                {d.day.slice(0, 3)}
              </button>
            ))}
          </div>

          <div className="surface-tint row-between">
            <div>
              <h2>{activeDay.day}</h2>
              <p className="p3">~{activeDay.totalCalories} kcal · {activeDay.totalProtein}g protein</p>
            </div>
            <span className="p3" style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
              Zero penalty if skipped
            </span>
          </div>

          {activeDay.meals.map((meal) => (
            <article key={meal.uid} className="card stack-sm">
              <div className="row-between">
                <span className="meal-slot-label" style={{ textTransform: 'capitalize' }}>{meal.slot}</span>
                <span className="p3" style={{ fontWeight: 700, color: 'var(--color-text)' }}>
                  ~{meal.calories} kcal · {meal.protein}g protein
                </span>
              </div>
              <h3>{meal.dish}</h3>
              <p className="p3">Portion: {meal.portion} (Carbs {meal.carbs}g · Fat {meal.fat}g)</p>
              <p className="p3" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                Why this: {meal.reason}
              </p>

              <div className="row-wrap" style={{ marginTop: 4 }}>
                <button
                  type="button"
                  className={`btn btn--sm ${meal.status === 'eaten' ? 'btn--primary' : 'btn--outline'}`}
                  onClick={() => actions.markPlannedMeal(activeDay.day, meal.slot, 'eaten')}
                >
                  {meal.status === 'eaten' ? '✓ Eaten' : 'Mark eaten'}
                </button>
                <button
                  type="button"
                  className={`btn btn--sm ${meal.status === 'skipped' ? 'btn--secondary' : 'btn--outline'}`}
                  onClick={() => actions.markPlannedMeal(activeDay.day, meal.slot, 'skipped')}
                >
                  {meal.status === 'skipped' ? 'Skipped' : 'Skip'}
                </button>
                <button
                  type="button"
                  className="btn btn--indigo btn--sm"
                  onClick={() => setSwappingMeal(swappingMeal?.uid === meal.uid ? null : meal)}
                >
                  Swap meal
                </button>
              </div>

              {swappingMeal?.uid === meal.uid && (
                <div className="surface-tint stack-sm" style={{ marginTop: 8 }}>
                  <div className="p3" style={{ fontWeight: 700, color: 'var(--color-text)' }}>
                    Safe alternatives within ~20% calories:
                  </div>
                  {swapOptions.map((alt) => (
                    <button
                      key={alt.id}
                      type="button"
                      className="option-tile"
                      onClick={() => {
                        actions.swapMealInPlan(activeDay.day, meal.slot, alt);
                        setSwappingMeal(null);
                      }}
                    >
                      <div>
                        <div>{alt.name}</div>
                        <div className="p3">{alt.portion} · ~{alt.calories} kcal · {alt.protein}g protein</div>
                      </div>
                      <span className="p3" style={{ fontWeight: 700, color: 'var(--color-primary)' }}>Pick</span>
                    </button>
                  ))}
                </div>
              )}
            </article>
          ))}
        </>
      )}

      {view === 'week' && (
        <div className="stack-sm">
          {plan.map((d, idx) => (
            <button
              key={d.day}
              type="button"
              className="card stack-sm"
              style={{ textAlign: 'left', cursor: 'pointer' }}
              onClick={() => {
                setSelectedDayIdx(idx);
                setView('day');
              }}
            >
              <div className="row-between">
                <h3>{d.day}</h3>
                <span className="p3" style={{ fontWeight: 700, color: 'var(--color-primary)' }}>~{d.totalCalories} kcal</span>
              </div>
              <p className="p3">{d.meals.map((m) => `${m.slot}: ${m.dish}`).join(' · ')}</p>
            </button>
          ))}
        </div>
      )}

      {view === 'grocery' && (
        <div className="stack-md">
          <h2>Weekly grocery list</h2>
          <p className="p3">Grouped from your 7-day plan. Tick items as you shop.</p>
          {groceryGroups.map((g) => (
            <div key={g.title} className="card stack-sm">
              <h3>{g.title}</h3>
              {g.items.map((ing) => {
                const checked = Boolean(state.groceryChecked[ing]);
                return (
                  <label key={ing} className={`option-tile${checked ? ' selected' : ''}`}>
                    <span style={{ textDecoration: checked ? 'line-through' : 'none' }}>{ing}</span>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => actions.toggleGroceryItem(ing)}
                      style={{ width: 20, height: 20 }}
                    />
                  </label>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
