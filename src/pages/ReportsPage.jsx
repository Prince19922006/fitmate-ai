import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import FitMateMascot from '../components/FitMateMascot';

const SAMPLE_LAB_ROWS = [
  { parameter: 'HbA1c', value: '6.1', unit: '%', low: '4.0', high: '5.6', note: 'Reflects average blood sugar over the last 2–3 months.' },
  { parameter: 'Vitamin D (25-OH)', value: '18', unit: 'ng/mL', low: '30', high: '100', note: 'Supports bone strength, immunity, and daily energy.' },
  { parameter: 'Fasting Glucose', value: '96', unit: 'mg/dL', low: '70', high: '99', note: 'Blood sugar level after overnight fasting.' },
  { parameter: 'LDL Cholesterol', value: '138', unit: 'mg/dL', low: '0', high: '100', note: 'One of the cholesterol markers doctors check for heart health.' },
];

export default function ReportsPage() {
  const { state, actions } = useApp();
  const [draftName, setDraftName] = useState('');
  const [draftRows, setDraftRows] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  const isPro = state.subscription.plan === 'pro';
  const limit = isPro ? 5 : 1;
  const used = state.usage.bloodReports || 0;

  if (!state.bloodReportConsent) {
    return (
      <div className="app-column stack-md">
        <div className="card stack-md" style={{ padding: 24 }}>
          <div className="row-wrap">
            <FitMateMascot expression="concerned" size={64} />
            <div>
              <h1>Blood Report Explanation</h1>
              <p className="p3">Separate privacy consent required (FR-56)</p>
            </div>
          </div>
          <p className="p2">
            Blood reports are sensitive health documents. FitMate extracts numbers into an editable table so <strong>you confirm every value first</strong>, explains terms in plain language, and directs you to a qualified doctor. FitMate never diagnoses medical conditions.
          </p>
          <button type="button" className="btn btn--primary" onClick={() => actions.grantBloodReportConsent()}>
            Give Separate Consent for Blood Reports
          </button>
        </div>
      </div>
    );
  }

  const startExtraction = (filename) => {
    if (used >= limit) {
      actions.showToast(`Blood report limit (${limit} on ${state.subscription.plan}) reached.`);
      return;
    }
    setDraftName(filename);
    setDraftRows(SAMPLE_LAB_ROWS.map((r) => ({ ...r })));
    setConfirmed(false);
  };

  const updateRow = (idx, field, val) => {
    setDraftRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [field]: val } : r)));
  };

  const evaluateStatus = (row) => {
    const v = Number(row.value);
    const lo = row.low !== '' ? Number(row.low) : null;
    const hi = row.high !== '' ? Number(row.high) : null;
    if (lo === null && hi === null) return 'No range printed on report';
    if (lo !== null && v < lo) return 'Below report range — discuss with a doctor';
    if (hi !== null && v > hi) return 'Above report range — discuss with a doctor';
    return 'Within report range';
  };

  const confirmAndSave = () => {
    setConfirmed(true);
    actions.saveBloodReport({
      id: `rep-${Date.now()}`,
      filename: draftName,
      uploadedAt: new Date().toISOString().slice(0, 10),
      rows: draftRows.map((r) => ({ ...r, status: evaluateStatus(r) })),
    });
    actions.showToast('Values confirmed! Plain-language explanation unlocked below.');
  };

  return (
    <div className="app-column stack-md">
      <div className="row-between">
        <h1>Blood Reports</h1>
        <span className="chip">{used} / {limit} used</span>
      </div>

      <div className="safety-banner p3">
        <strong>Educational only — never a diagnosis:</strong> Always review out-of-range values with a qualified doctor.
      </div>

      <div className="card stack-sm">
        <label className="btn btn--primary" style={{ width: '100%' }}>
          Upload Blood Report (PDF, JPG or PNG up to 10 MB)
          <input
            type="file"
            accept=".pdf,image/jpeg,image/png"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) startExtraction(f.name);
              e.target.value = '';
            }}
          />
        </label>
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={() => startExtraction('Sample_UrbanIndia_HealthPanel_2026.pdf')}
        >
          Try Sample Indian Blood Panel PDF
        </button>
      </div>

      {/* Step 1: User MUST confirm extracted values before explanation is enabled (FR-58) */}
      {draftRows && !confirmed && (
        <div className="card stack-md">
          <h2>Step 1: Verify Extracted Values ({draftName})</h2>
          <p className="p3">
            Check and edit any number or range against your original report. Explanation stays disabled until you confirm.
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Parameter</th>
                  <th>Value</th>
                  <th>Unit</th>
                  <th>Report Range</th>
                </tr>
              </thead>
              <tbody>
                {draftRows.map((r, i) => (
                  <tr key={r.parameter}>
                    <td><strong>{r.parameter}</strong></td>
                    <td><input className="input" style={{ minHeight: 36, width: 74 }} value={r.value} onChange={(e) => updateRow(i, 'value', e.target.value)} /></td>
                    <td>{r.unit}</td>
                    <td>{r.low} – {r.high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button type="button" className="btn btn--primary" onClick={confirmAndSave}>
            Confirm Values &amp; View Plain-Language Explanation →
          </button>
        </div>
      )}

      {/* Saved Reports with Plain-Language Explanations & Delete (FR-62) */}
      {state.reports.map((rep) => (
        <article key={rep.id} className="card stack-md">
          <div className="row-between">
            <div>
              <h2>{rep.filename}</h2>
              <p className="p3">Confirmed on {rep.uploadedAt}</p>
            </div>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => actions.deleteBloodReport(rep.id)}>
              Delete Report
            </button>
          </div>

          {rep.rows.map((r) => {
            const outOfRange = r.status.includes('discuss with a doctor');
            return (
              <div key={r.parameter} className={outOfRange ? 'safety-banner stack-sm' : 'card stack-sm'} style={{ padding: 12 }}>
                <div className="row-between">
                  <strong>{r.parameter}: {r.value} {r.unit}</strong>
                  <span className={`chip ${outOfRange ? 'chip--safety' : ''}`}>
                    {outOfRange ? 'Out of report range' : 'In range'}
                  </span>
                </div>
                <p className="p3">Report reference range: {r.low} – {r.high} {r.unit}</p>
                <p className="p3">{r.note}</p>
                {outOfRange && (
                  <p className="p3" style={{ fontWeight: 700, color: 'var(--color-safety)' }}>
                    Next step: Discuss this value with a qualified doctor. FitMate can help you write down questions.
                  </p>
                )}
              </div>
            );
          })}
        </article>
      ))}
    </div>
  );
}
