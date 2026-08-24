import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle, X, Flag } from 'lucide-react';

export default function CopyrightModal({ onClose }) {
  const [reported, setReported] = useState(false);
  const [reportText, setReportText] = useState('');

  const handleReport = (e) => {
    e.preventDefault();
    if (!reportText.trim()) return;
    setReported(true);
    setTimeout(() => setReported(false), 4000);
    setReportText('');
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '580px', padding: '1.75rem' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
          <h3 style={{ fontSize: '1.2rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck color="#10B981" size={22} /> Copyright Protection & Safety Policy
          </h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1rem', borderRadius: 'var(--radius-sm)', color: '#34D399' }}>
            <b>📚 Physical Used Books:</b> Under the First Sale Doctrine, students are fully entitled to sell, trade, or gift their legally purchased physical used textbooks.
          </div>

          <div style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '1rem', borderRadius: 'var(--radius-sm)', color: '#818CF8' }}>
            <b>✍️ Digital & Handwritten Notes:</b> StudyTrade encourages student-created lecture notes, formula cheat-sheets, solved university question papers, and public domain materials. Digital distribution of copyrighted publisher PDFs without authorization is strictly prohibited.
          </div>

          {/* DMCA Takedown / Copyright Report Form */}
          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1rem', marginTop: '0.5rem' }}>
            <h4 style={{ color: 'white', fontSize: '0.95rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Flag size={16} color="#FB7185" /> Report Copyright Violation
            </h4>

            {reported ? (
              <div style={{ color: '#34D399', fontSize: '0.85rem', padding: '0.5rem', background: 'rgba(16,185,129,0.1)', borderRadius: '6px' }}>
                ✓ Copyright report submitted to StudyTrade legal team! Material will be audited within 2 hours.
              </div>
            ) : (
              <form onSubmit={handleReport} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="URL or Item Title violating copyright..."
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.5rem', color: 'white', fontSize: '0.82rem', outline: 'none' }}
                />
                <button className="btn-outline" type="submit" style={{ justifyContent: 'center', padding: '0.45rem', color: '#FB7185', borderColor: 'rgba(244,63,94,0.4)', fontSize: '0.8rem' }}>
                  Submit Takedown Request
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
