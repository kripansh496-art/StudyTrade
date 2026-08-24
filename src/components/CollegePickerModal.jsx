import React from 'react';
import { MapPin, School, GraduationCap, X } from 'lucide-react';

export default function CollegePickerModal({ onClose, colleges, selectedCollege, setSelectedCollege }) {
  return (
    <div 
      className="modal-overlay" 
      onClick={onClose}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(5, 8, 15, 0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
    >
      <div
        className="glass-panel"
        onClick={(e) => e.stopPropagation()}
        style={{ 
          width: '100%', 
          maxWidth: '520px', 
          maxHeight: '85vh', 
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9)',
          border: '1px solid rgba(99, 102, 241, 0.4)',
          borderRadius: '16px',
          background: 'rgba(15, 22, 36, 0.96)'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexShrink: 0 }}>
          <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'white' }}>
            <MapPin color="#6366F1" size={20} /> Select Your School or College
          </h3>
          <button 
            onClick={onClose} 
            style={{ 
              background: 'rgba(255,255,255,0.08)', 
              border: 'none', 
              color: 'white', 
              cursor: 'pointer', 
              width: '30px', 
              height: '30px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center' 
            }}
          >
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem', flexShrink: 0 }}>
          Choose your institution to filter notes and used textbooks from your classmates.
        </p>

        {/* Scrollable List — flex: 1 with minHeight: 0 ensures smooth scrolling without overflow */}
        <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingRight: '6px' }}>

          {/* 🎒 Schools Group */}
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.35rem 0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
            <School size={14} color="#10B981" /> Schools (Class 9–12)
          </div>

          {colleges.filter(c => c.type === 'school').map((c) => (
            <div
              key={c.id}
              onClick={() => {
                setSelectedCollege(c);
                onClose();
              }}
              style={{
                padding: '0.75rem 1rem',
                background: selectedCollege?.id === c.id ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                border: selectedCollege?.id === c.id ? '1px solid #10B981' : '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexShrink: 0,
                transition: 'all 0.15s ease'
              }}
            >
              <div>
                <div style={{ fontWeight: 600, color: 'white', fontSize: '0.9rem' }}>{c.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>📍 {c.location}</div>
              </div>
              {selectedCollege?.id === c.id && <span className="badge badge-emerald">✓ Selected</span>}
            </div>
          ))}

          {/* 🎓 Colleges Group */}
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#818CF8', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.5rem 0.25rem 0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.5rem', borderTop: '1px solid var(--border-light)', flexShrink: 0 }}>
            <GraduationCap size={14} color="#818CF8" /> Colleges & Universities
          </div>

          {colleges.filter(c => c.type === 'college').map((c) => (
            <div
              key={c.id}
              onClick={() => {
                setSelectedCollege(c);
                onClose();
              }}
              style={{
                padding: '0.75rem 1rem',
                background: selectedCollege?.id === c.id ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                border: selectedCollege?.id === c.id ? '1px solid #6366F1' : '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexShrink: 0,
                transition: 'all 0.15s ease'
              }}
            >
              <div>
                <div style={{ fontWeight: 600, color: 'white', fontSize: '0.9rem' }}>{c.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>📍 {c.location}</div>
              </div>
              {selectedCollege?.id === c.id && <span className="badge badge-indigo">✓ Selected</span>}
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
