import React, { useMemo, useState } from 'react';
import { INDIAN_FOODS } from '../lib/indianFoods';
import { useApp } from '../context/AppContext';

export default function LogMealPage({ navigate }) {
  const { state, todayKey, actions } = useApp();
  const [query, setQuery] = useState('');
  const [slot, setSlot] = useState('lunch');
  const [showManual, setShowManual] = useState(false);
  const [manual, setManual] = useState({ name: '', portion: '1 bowl', calories: '250', protein: '10', carbs: '32', fat: '8' });

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INDIAN_FOODS.slice(0, 12);
    return INDIAN_FOODS.filter((f) => f.name.toLowerCase().includes(q)).slice(0, 20);
  }, [query]);

  const todayLogs = state.mealLogs.filter((m) => m.dateKey === todayKey);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manual.name.trim()) return;
    actions.logMeal({
      name: manual.name.trim(),
      portion: manual.portion,
      calories: Number(manual.calories) || 0,
      protein: Number(manual.protein) || 0,
      carbs: Number(manual.carbs) || 0,
      fat: Number(manual.fat) || 0,
      slot,
      source: 'manual',
    });
    setManual({ name: '', portion: '1 bowl', calories: '250', protein: '10', carbs: '32', fat: '8' });
    setShowManual(false);
  };

  return (
    <div className="app-column stack-md">
      <div className="row-between">
        <h1>Log a Meal</h1>
        <button type="button" className="btn btn--outline btn--sm" onClick={() => navigate('/log/scan')}>
          📷 Photo Scan
        </button>
      </div>

      <div className="row-wrap">
        {['breakfast', 'lunch', 'snack', 'dinner'].map((s) => (
          <button
            key={s}
            type="button"
            className={`btn btn--sm ${slot === s ? 'btn--primary' : 'btn--outline'}`}
            style={{ textTransform: 'capitalize' }}
            onClick={() => setSlot(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <input
        type="search"
        className="input"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={`Search ${INDIAN_FOODS.length} Indian foods (roti, dal, poha, idli, chai...)`}
        aria-label="Search Indian foods"
      />

      <div className="stack-sm">
        {results.map((item) => (
          <div key={item.id} className="card row-between" style={{ padding: 14 }}>
            <div>
              <div style={{ fontWeight: 700 }}>{item.name}</div>
              <div className="p3">
                {item.portion} · ~{item.calories} kcal · P {item.protein}g · C {item.carbs}g · F {item.fat}g
              </div>
            </div>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() =>
                actions.logMeal({
                  name: item.name,
                  portion: item.portion,
                  calories: item.calories,
                  protein: item.protein,
                  carbs: item.carbs,
                  fat: item.fat,
                  slot,
                  source: 'search',
                })
              }
            >
              + Log
            </button>
          </div>
        ))}
      </div>

      {/* Manual Entry fallback (Edge case: Food not found) */}
      <div className="card stack-sm">
        <div className="row-between">
          <h3>Can’t find your dish?</h3>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => setShowManual((v) => !v)}>
            {showManual ? 'Close' : 'Manual Entry'}
          </button>
        </div>
        {showManual && (
          <form onSubmit={handleManualSubmit} className="stack-sm">
            <input className="input" placeholder="Dish name" value={manual.name} onChange={(e) => setManual({ ...manual, name: e.target.value })} required />
            <div className="grid-2">
              <input className="input" placeholder="Portion (e.g. 1 katori)" value={manual.portion} onChange={(e) => setManual({ ...manual, portion: e.target.value })} />
              <input className="input" type="number" placeholder="Calories" value={manual.calories} onChange={(e) => setManual({ ...manual, calories: e.target.value })} />
            </div>
            <button type="submit" className="btn btn--secondary">Save Manual Meal</button>
          </form>
        )}
      </div>

      {/* Today's Logged Meals */}
      <section className="card stack-sm">
        <h2>Logged Today ({todayLogs.length})</h2>
        {todayLogs.length === 0 ? (
          <p className="p3">No meals logged yet today. Tap any food above to log in one tap.</p>
        ) : (
          todayLogs.map((m) => (
            <div key={m.id} className="row-between" style={{ padding: '8px 0', borderBottom: '1px solid var(--color-border)' }}>
              <div>
                <div style={{ fontWeight: 600 }}>{m.name}</div>
                <div className="p3">{m.slot} · {m.portion} · ~{m.calories} kcal</div>
              </div>
              <button type="button" className="btn btn--outline btn--sm" onClick={() => actions.deleteMealLog(m.id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
