import React, { useState } from 'react';
import { 
  Printer, 
  Sparkles, 
  Bookmark, 
  Download, 
  ZoomIn, 
  ZoomOut, 
  ChevronLeft, 
  ChevronRight, 
  List, 
  Maximize2, 
  Sun, 
  Moon, 
  ArrowLeft,
  Search,
  Check
} from 'lucide-react';

export default function DigitalReaderView({ item, onBack, onOpenPrintService, onOpenAiTools }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100); // 75, 100, 125, 150
  const [readerTheme, setReaderTheme] = useState('dark'); // 'dark', 'light', 'sepia'
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const doc = item || {
    title: 'DBMS Complete Unit 1–5 Handwritten Master Notes',
    author: 'Ananya Gupta (Branch Topper)',
    pageCount: 87,
    college: 'IIT Bombay',
    subject: 'DBMS',
    sampleContent: 'ER Modeling, Relational Algebra, B+ Trees, 1NF to 5NF Normalization, Transaction Concurrency'
  };

  const totalPages = doc.pageCount || 87;

  // Mock table of contents
  const toc = [
    { title: 'Unit 1: ER Modeling & Relational Schema', page: 1 },
    { title: 'Unit 2: Relational Algebra & SQL Queries', page: 18 },
    { title: 'Unit 3: Database Normalization (1NF to 5NF)', page: 34 },
    { title: 'Unit 4: B+ Trees & Indexing Algorithms', page: 58 },
    { title: 'Unit 5: Transaction Concurrency & ACID', page: 72 }
  ];

  return (
    <div style={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column', background: '#070A12' }}>
      
      {/* Reader Top Action Bar */}
      <div className="glass-panel" style={{ borderRadius: 0, borderLeft: 'none', borderRight: 'none', padding: '0.75rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', background: 'rgba(15, 22, 36, 0.98)' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={onBack}
            className="btn-outline" 
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.82rem' }}
          >
            <ArrowLeft size={16} /> Back to Marketplace
          </button>

          <div>
            <h3 style={{ fontSize: '1.05rem', color: 'white', fontWeight: 700 }}>{doc.title}</h3>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              By {doc.author} • {doc.college} ({totalPages} Pages)
            </div>
          </div>
        </div>

        {/* Viewport Zoom & Page Jump Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255, 255, 255, 0.04)', border: '1px solid var(--border-light)', padding: '0.25rem 0.75rem', borderRadius: '9999px' }}>
          <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
            <ChevronLeft size={18} />
          </button>
          
          <span style={{ fontSize: '0.85rem', color: 'white', fontWeight: 600 }}>
            Page {currentPage} / {totalPages}
          </span>

          <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
            <ChevronRight size={18} />
          </button>

          <div style={{ height: '14px', width: '1px', background: 'var(--border-light)', margin: '0 0.2rem' }} />

          <button onClick={() => setZoomLevel((z) => Math.max(75, z - 25))} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <ZoomOut size={16} />
          </button>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{zoomLevel}%</span>
          <button onClick={() => setZoomLevel((z) => Math.min(175, z + 25))} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <ZoomIn size={16} />
          </button>
        </div>

        {/* Action Buttons: Print Physical Copy & AI Assistant */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <button 
            className="btn-emerald"
            onClick={() => onOpenPrintService(doc)}
            style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem' }}
          >
            <Printer size={16} /> Get Physical Printed Copy
          </button>

          <button 
            className="btn-outline"
            onClick={() => onOpenAiTools(doc)}
            style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem', color: '#A78BFA', borderColor: 'rgba(139, 92, 246, 0.4)' }}
          >
            <Sparkles size={16} /> Process with AI
          </button>

          <button 
            onClick={() => setIsBookmarked(!isBookmarked)}
            style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '0.45rem', cursor: 'pointer', color: isBookmarked ? '#FBBF24' : 'white' }}
          >
            <Bookmark size={18} fill={isBookmarked ? '#FBBF24' : 'none'} />
          </button>
        </div>

      </div>

      {/* Main Split Body */}
      <div style={{ flex: '1', display: 'flex', overflow: 'hidden' }}>
        
        {/* Left Sidebar Pane (Table of Contents & Thumbnails) */}
        {sidebarOpen && (
          <div style={{ width: '280px', background: '#0D1322', borderRight: '1px solid var(--border-light)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <List size={16} color="#6366F1" /> Table of Contents
              </span>
              <button onClick={() => setSidebarOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem' }}>✕</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {toc.map((chap, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentPage(chap.page)}
                  style={{
                    padding: '0.55rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    background: currentPage >= chap.page && (idx === toc.length - 1 || currentPage < toc[idx+1].page) ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                    border: currentPage >= chap.page && (idx === toc.length - 1 || currentPage < toc[idx+1].page) ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    color: 'white',
                    display: 'flex',
                    justify: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '180px' }}>{chap.title}</span>
                  <span style={{ fontSize: '0.72rem', color: '#818CF8', fontWeight: 600 }}>P.{chap.page}</span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1rem', marginTop: '0.5rem' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'white', marginBottom: '0.75rem' }}>Page Thumbnails</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((pNum) => (
                  <div
                    key={pNum}
                    onClick={() => setCurrentPage(pNum)}
                    style={{
                      background: '#151D2F',
                      border: currentPage === pNum ? '2px solid #10B981' : '1px solid var(--border-light)',
                      borderRadius: '6px',
                      padding: '0.4rem',
                      textAlign: 'center',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ height: '70px', background: '#1E293B', borderRadius: '4px', marginBottom: '0.3rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      📄 Page {pNum}
                    </div>
                    <span style={{ fontSize: '0.7rem', color: currentPage === pNum ? '#34D399' : 'var(--text-secondary)' }}>Page {pNum}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Central Viewport Page Area */}
        <div style={{ flex: '1', overflow: 'auto', padding: '2rem', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', background: readerTheme === 'dark' ? '#070A12' : readerTheme === 'light' ? '#F8FAFC' : '#F5EBE0' }}>
          
          {!sidebarOpen && (
            <button 
              onClick={() => setSidebarOpen(true)}
              style={{ position: 'fixed', left: '15px', top: '140px', background: 'rgba(99, 102, 241, 0.9)', color: 'white', border: 'none', padding: '0.5rem 0.8rem', borderRadius: '0 8px 8px 0', cursor: 'pointer', zIndex: 10, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <List size={14} /> Open Sidebar
            </button>
          )}

          {/* Rendered Document Page Sheet */}
          <div 
            style={{ 
              width: `${Math.round(750 * (zoomLevel / 100))}px`, 
              minHeight: `${Math.round(950 * (zoomLevel / 100))}px`, 
              background: readerTheme === 'dark' ? '#121826' : '#FFFFFF', 
              color: readerTheme === 'dark' ? '#F8FAFC' : '#0F172A',
              borderRadius: '8px', 
              boxShadow: '0 15px 40px rgba(0, 0, 0, 0.6)', 
              border: readerTheme === 'dark' ? '1px solid var(--border-light)' : '1px solid #E2E8F0',
              padding: '3rem',
              transition: 'all 0.2s ease',
              fontFamily: 'Inter, sans-serif'
            }}
          >
            {/* Header of Note Sheet */}
            <div style={{ borderBottom: '2px solid #6366F1', paddingBottom: '1rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '0.75rem', color: '#6366F1', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>StudyTrade Digital Reader • Verified Note</span>
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '0.2rem' }}>{doc.subject} — Page {currentPage}</h2>
              </div>
              <div style={{ textAlign: 'right', fontSize: '0.78rem', opacity: 0.7 }}>
                Uploaded by {doc.author}<br />
                {doc.college}
              </div>
            </div>

            {/* Note Handwritten / Typed Content View */}
            <div style={{ fontSize: '1rem', lineHeight: '1.8', opacity: 0.9 }}>
              <div style={{ background: readerTheme === 'dark' ? 'rgba(99, 102, 241, 0.1)' : '#EEF2FF', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #6366F1', marginBottom: '1.5rem', fontWeight: 600 }}>
                💡 Key Topic Page {currentPage}: {toc[(currentPage - 1) % toc.length].title}
              </div>

              <p style={{ marginBottom: '1rem' }}>
                <b>1. Definition & Core Rules:</b><br />
                A relation R is said to be in 3rd Normal Form (3NF) if it is in 2NF and no non-prime attribute is transitively dependent on the primary key.
              </p>

              <div style={{ border: '1px solid rgba(255, 255, 255, 0.1)', padding: '1.25rem', borderRadius: '8px', background: readerTheme === 'dark' ? 'rgba(0, 0, 0, 0.25)' : '#F1F5F9', marginBottom: '1.5rem' }}>
                <div style={{ fontWeight: 700, color: '#10B981', marginBottom: '0.5rem' }}>Relational Algebra Formula:</div>
                <code>π<sub>Student_ID, Name</sub> ( σ<sub>Semester = 3</sub> (STUDENT ⋈ COURSE) )</code>
              </div>

              <p style={{ marginBottom: '1rem' }}>
                <b>2. B+ Tree Index Node Splitting Algorithm:</b><br />
                When an index leaf node exceeds capacity <i>m</i>, the median key is pushed up to the parent internal node, and the leaf is split into two equal halves with a forward pointer.
              </p>

              <div style={{ background: readerTheme === 'dark' ? 'rgba(245, 158, 11, 0.1)' : '#FEF3C7', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #F59E0B', marginTop: '2rem', fontSize: '0.88rem' }}>
                ⚠️ <b>University Exam Tip:</b> Draw neat diagrams for B+ Tree leaf pointer linking. Marks are deducted if forward sequential links are omitted!
              </div>
            </div>

            {/* Sheet Footer */}
            <div style={{ marginTop: '4rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', opacity: 0.6 }}>
              <span>StudyTrade Verified Document #{doc.id || 'notes-1'}</span>
              <span>Page {currentPage} of {totalPages}</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
