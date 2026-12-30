import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import FitMateMascot from '../components/FitMateMascot';

export default function CheckInPage({ navigate }) {
  const { actions } = useApp();
  const [mood, setMood] = useState('Good & steady');
  const [adherence, setAdherence] = useState('Mostly on track');
  const [note, setNote] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    actions.submitCheckIn({ mood, adherence, note });
    navigate('/today');
  };

  return (
    <div className="app-column stack-md">
      <div className="card stack-md" style={{ padding: 24 }}>
        <div className="row-wrap">
          <FitMateMascot expression="encouraging" size={64} />
          <div>
            <h1>Evening Check-in</h1>
            <p className="p3">Takes under 30 seconds · +10 XP once per day</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="stack-md">
          <div className="stack-sm">
            <h3>How did today feel?</h3>
            <div className="row-wrap">
              {['Energised', 'Good & steady', 'Busy day', 'Tough day'].map((m) => (
                <button key={m} type="button" className={`btn btn--sm ${mood === m ? 'btn--primary' : 'btn--outline'}`} onClick={() => setMood(m)}>
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="stack-sm">
            <h3>How did meals &amp; habits go?</h3>
            <div className="row-wrap">
              {['Followed plan well', 'Mostly on track', 'Off routine — fresh start tomorrow'].map((a) => (
                <button key={a} type="button" className={`btn btn--sm ${adherence === a ? 'btn--secondary' : 'btn--outline'}`} onClick={() => setAdherence(a)}>
                  {a}
                </button>
              ))}
            </div>
          </div>

          <div className="stack-sm">
            <label htmlFor="checkin-note" style={{ fontWeight: 700 }}>One quick note (optional)</label>
            <textarea
              id="checkin-note"
              className="textarea"
              rows="3"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Loved the moong dal chilla, felt hungry at 5 pm..."
            />
          </div>

          <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
            Complete Check-in ✓
          </button>
        </form>
      </div>
    </div>
  );
}
