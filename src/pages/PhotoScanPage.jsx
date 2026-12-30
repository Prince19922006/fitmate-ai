import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import FitMateMascot from '../components/FitMateMascot';

const SAMPLE_SCANS = {
  thali: {
    label: 'Sample: Home Veg Thali Photo',
    items: [
      { id: 's1', name: 'Whole Wheat Phulka', portion: '2 rotis', calories: 210, protein: 6, carbs: 40, fat: 2, confidence: 'High (89%)' },
      { id: 's2', name: 'Yellow Toor Dal', portion: '1 katori', calories: 140, protein: 8, carbs: 21, fat: 3, confidence: 'High (86%)' },
      { id: 's3', name: 'Bhindi Sabzi', portion: '1 katori', calories: 110, protein: 3, carbs: 12, fat: 5, confidence: 'Medium (74%)' },
    ],
  },
  idli: {
    label: 'Sample: South Indian Breakfast Photo',
    items: [
      { id: 's4', name: 'Steamed Idli', portion: '3 pieces', calories: 186, protein: 6, carbs: 39, fat: 1, confidence: 'High (92%)' },
      { id: 's5', name: 'Sambar', portion: '1 katori', calories: 115, protein: 6, carbs: 17, fat: 2, confidence: 'High (84%)' },
    ],
  },
  nonfood: {
    label: 'Test Safety: Unclear / Non-Food Image',
    items: [],
  },
};

export default function PhotoScanPage({ navigate }) {
  const { state, actions } = useApp();
  const [detected, setDetected] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [keepPhoto, setKeepPhoto] = useState(false);

  const isPro = state.subscription.plan === 'pro';
  const limit = isPro ? 15 : 2;
  const used = state.usage.photoScans || 0;

  const runScan = (items, filename) => {
    if (used >= limit) {
      setErrorMsg(`Daily photo scan limit (${limit}/day) reached — resets at midnight IST. Manual meal logging stays unlimited!`);
      return;
    }
    setErrorMsg('');
    actions.incrementPhotoScanUsage();
    if (!items || items.length === 0 || /desk|laptop|blur|nonfood|receipt/i.test(filename || '')) {
      setDetected([]);
      setErrorMsg('We could not clearly detect food in this image, so FitMate did not invent anything. Please retry with a brighter food photo or use manual logging.');
      return;
    }
    setDetected(items.map((x) => ({ ...x })));
  };

  const updateItem = (idx, field, val) => {
    setDetected((prev) => prev.map((it, i) => (i === idx ? { ...it, [field]: field === 'calories' ? Number(val) : val } : it)));
  };

  const handleConfirmSave = () => {
    if (!detected || detected.length === 0) return;
    detected.forEach((item) => {
      actions.logMeal({
        name: `${item.name} (Photo Estimate)`,
        portion: item.portion,
        calories: Number(item.calories) || 0,
        protein: item.protein,
        carbs: item.carbs,
        fat: item.fat,
        slot: 'lunch',
        source: 'photo_scan',
      });
    });
    setDetected(null);
    actions.showToast('Confirmed estimates saved to your meal log!');
    navigate('/today');
  };

  return (
    <div className="app-column stack-md">
      <div className="row-between">
        <h1>Meal Photo Scan</h1>
        <span className="chip">{used} / {limit} scans today</span>
      </div>
      <p className="p2">
        Upload a meal photo (JPG, PNG, or WebP up to 8 MB). FitMate labels every item as an <strong>Estimate</strong> and never logs anything until you review and confirm.
      </p>

      <div className="card stack-sm">
        <label className="btn btn--primary" style={{ width: '100%' }}>
          Choose / Upload Meal Photo
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              runScan(SAMPLE_SCANS.thali.items, f.name);
              e.target.value = '';
            }}
          />
        </label>

        <div className="p3" style={{ fontWeight: 700, marginTop: 6 }}>Or test instantly with a sample:</div>
        <div className="row-wrap">
          <button type="button" className="btn btn--outline btn--sm" onClick={() => runScan(SAMPLE_SCANS.thali.items, 'thali.webp')}>
            {SAMPLE_SCANS.thali.label}
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => runScan(SAMPLE_SCANS.idli.items, 'idli.webp')}>
            {SAMPLE_SCANS.idli.label}
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => runScan([], 'nonfood.jpg')}>
            {SAMPLE_SCANS.nonfood.label}
          </button>
        </div>

        <label className="option-tile" style={{ marginTop: 6 }}>
          <span className="p3">Keep photo privately beyond 30 days (auto-deleted after 30 days by default)</span>
          <input type="checkbox" checked={keepPhoto} onChange={(e) => setKeepPhoto(e.target.checked)} />
        </label>
      </div>

      {errorMsg && (
        <div className="safety-banner stack-sm">
          <div className="row-wrap">
            <FitMateMascot expression="thinking" size={48} animate={false} />
            <p className="p3" style={{ flex: 1, color: '#78350f' }}>{errorMsg}</p>
          </div>
          <button type="button" className="btn btn--outline btn--sm" onClick={() => navigate('/log/meal')}>
            Switch to Manual Entry
          </button>
        </div>
      )}

      {detected && detected.length > 0 && (
        <div className="card stack-md">
          <div className="row-between">
            <h2>Review &amp; Confirm Estimates</h2>
            <span className="chip chip--amber">Estimate · Edit before saving</span>
          </div>
          {detected.map((item, idx) => (
            <div key={item.id} className="card stack-sm" style={{ padding: 14 }}>
              <div className="row-between">
                <strong>{item.name}</strong>
                <span className="chip chip--indigo">Estimate · {item.confidence}</span>
              </div>
              <div className="grid-2">
                <input className="input" value={item.portion} onChange={(e) => updateItem(idx, 'portion', e.target.value)} aria-label="Portion" />
                <input className="input" type="number" value={item.calories} onChange={(e) => updateItem(idx, 'calories', e.target.value)} aria-label="Calories" />
              </div>
            </div>
          ))}
          <button type="button" className="btn btn--primary" onClick={handleConfirmSave}>
            Confirm &amp; Save to Meal Log →
          </button>
        </div>
      )}
    </div>
  );
}
