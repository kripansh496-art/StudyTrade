import React, { useState } from 'react';
import { 
  FileQuestion, 
  Search, 
  Filter, 
  CheckCircle, 
  Download, 
  Printer, 
  Eye, 
  PlusCircle, 
  GraduationCap, 
  School, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  DollarSign, 
  BookOpen, 
  X,
  MessageCircle,
  Zap,
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function QuestionPapersView({ 
  listings, 
  selectedCollege, 
  onOpenReader, 
  onOpenPrintService, 
  onOpenSellModal 
}) {
  const [selectedStream, setSelectedStream] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [searchFilter, setSearchFilter] = useState('');
  
  // Modal states
  const [activePreviewDoc, setActivePreviewDoc] = useState(null);
  const [buyingDoc, setBuyingDoc] = useState(null);
  const [purchasedDocs, setPurchasedDocs] = useState({});
  const [purchasingSuccessDoc, setPurchasingSuccessDoc] = useState(null);

  // Filter listings to include question papers
  const pyqListings = listings.filter((item) => {
    const isPyq = item.category === 'question-paper' || item.title.toLowerCase().includes('question') || item.title.toLowerCase().includes('pyq') || item.title.toLowerCase().includes('paper');
    if (!isPyq) return false;

    // Stream filter
    if (selectedStream !== 'all' && item.stream !== selectedStream) return false;

    // Level filter
    if (selectedLevel !== 'all' && item.level !== selectedLevel) return false;

    // Year filter
    if (selectedYear !== 'all') {
      const yearStr = item.examYear || item.title;
      if (selectedYear === 'archive') {
        if (!yearStr.includes('2018') && !yearStr.includes('2017') && !yearStr.includes('2016') && !yearStr.includes('2015') && !yearStr.includes('10-Year') && !yearStr.includes('8-Year')) {
          return false;
        }
      } else if (!yearStr.includes(selectedYear)) {
        return false;
      }
    }

    // Search filter
    if (searchFilter) {
      const q = searchFilter.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSubject = item.subject?.toLowerCase().includes(q);
      const matchCollege = item.college?.toLowerCase().includes(q);
      const matchExam = item.examType?.toLowerCase().includes(q);
      if (!matchTitle && !matchSubject && !matchCollege && !matchExam) return false;
    }

    return true;
  });

  const handleBuyConfirm = (doc) => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    setPurchasedDocs(prev => ({ ...prev, [doc.id]: true }));
    setBuyingDoc(null);
    setPurchasingSuccessDoc(doc);
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1.5rem 1rem' }}>

      {/* Hero Banner */}
      <div 
        className="glass-panel"
        style={{
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(16, 185, 129, 0.15) 100%)',
          padding: '2rem',
          borderRadius: 'var(--radius-xl)',
          marginBottom: '2rem',
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgba(99, 102, 241, 0.3)'
        }}
      >
        <div style={{ maxWidth: '750px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
            <span className="badge badge-indigo">📜 Question Bank & PYQs</span>
            <span className="badge badge-emerald">Verified Answers Included</span>
            <span className="badge badge-amber">🏆 Competitive Exams (JEE, NEET, GATE, UPSC)</span>
          </div>
          
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: 'white', marginBottom: '0.5rem', lineHeight: 1.2 }}>
            Previous Year Question Papers & Solved Keys
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.25rem' }}>
            Access 10+ years of previous year exam papers for School, College Semesters, and Competitive Entrance Exams (JEE, NEET, GATE, UPSC, CUET, CA) from top scorers.
          </p>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button 
              className="btn-emerald"
              onClick={onOpenSellModal}
              style={{ fontSize: '0.88rem' }}
            >
              <PlusCircle size={17} /> Upload & Sell Question Papers
            </button>
          </div>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div style={{ marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        {/* Top Controls Row: Search + Level Toggle */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          
          {/* Search Box */}
          <div style={{ position: 'relative', flex: 1, minWidth: '260px' }}>
            <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              placeholder="Search PYQs by Exam (JEE, NEET, UPSC, GATE), Subject, or Year..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              style={{
                width: '100%',
                background: 'rgba(15, 22, 36, 0.9)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                padding: '0.6rem 1rem 0.6rem 2.4rem',
                color: 'white',
                fontSize: '0.88rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Level Filter Buttons */}
          <div style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.05)', padding: '0.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', flexWrap: 'wrap', gap: '0.2rem' }}>
            {[
              { id: 'all', label: 'All Levels' },
              { id: 'school', label: '🎒 School (9-12)' },
              { id: 'college', label: '🎓 College' },
              { id: 'competitive', label: '🏆 Competitive Exams' }
            ].map((lvl) => (
              <button
                key={lvl.id}
                onClick={() => setSelectedLevel(lvl.id)}
                style={{
                  background: selectedLevel === lvl.id ? 'var(--gradient-primary)' : 'transparent',
                  color: selectedLevel === lvl.id ? 'white' : 'var(--text-secondary)',
                  border: 'none',
                  padding: '0.4rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8rem',
                  fontWeight: selectedLevel === lvl.id ? 600 : 400,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {lvl.label}
              </button>
            ))}
          </div>

        </div>

        {/* Previous Years Archive Bar & Stream Pills Bar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          
          {/* Year Archive Filter Bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
            <span style={{ fontSize: '0.8rem', color: '#FBBF24', fontWeight: 700, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              📅 Exam Year Archive:
            </span>
            {[
              { id: 'all', label: 'All Years' },
              { id: '2025', label: '2025 Solved' },
              { id: '2024', label: '2024' },
              { id: '2023', label: '2023' },
              { id: '2022', label: '2022' },
              { id: '2021', label: '2021' },
              { id: '2020', label: '2020' },
              { id: 'archive', label: '📜 10-Year Master Bundles' }
            ].map((yr) => (
              <button
                key={yr.id}
                onClick={() => setSelectedYear(yr.id)}
                style={{
                  background: selectedYear === yr.id ? 'rgba(251, 191, 36, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                  border: selectedYear === yr.id ? '1px solid #FBBF24' : '1px solid var(--border-light)',
                  color: selectedYear === yr.id ? '#FBBF24' : 'var(--text-secondary)',
                  padding: '0.35rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: selectedYear === yr.id ? 600 : 400,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease'
                }}
              >
                {yr.label}
              </button>
            ))}
          </div>

          {/* Stream Pills Bar */}
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
            {[
              { id: 'all', label: 'All Streams' },
              { id: 'competitive-jee', label: '🎯 JEE Main & Advanced' },
              { id: 'competitive-neet', label: '🩺 NEET Medical Entrance' },
              { id: 'competitive-gate', label: '💻 GATE CS & Engg' },
              { id: 'competitive-upsc', label: '🏛️ UPSC Civil Services' },
              { id: 'competitive-cuet', label: '🎓 CUET Entrance' },
              { id: 'science-pcm', label: '🔬 Science (PCM)' },
              { id: 'science-pcb', label: '🧬 Science (PCB)' },
              { id: 'commerce', label: '📊 Commerce & CA' },
              { id: 'humanities', label: '🎨 Arts & Humanities' },
              { id: 'cs-it', label: '💻 CS & IT' },
              { id: 'medical', label: '🩺 Medical & MBBS' },
              { id: 'core-engg', label: '⚙️ Core Engineering' }
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setSelectedStream(st.id)}
                style={{
                  background: selectedStream === st.id ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                  border: selectedStream === st.id ? '1px solid #6366F1' : '1px solid var(--border-light)',
                  color: selectedStream === st.id ? '#A78BFA' : 'var(--text-secondary)',
                  padding: '0.4rem 0.85rem',
                  borderRadius: '9999px',
                  fontSize: '0.8rem',
                  fontWeight: selectedStream === st.id ? 600 : 400,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease'
                }}
              >
                {st.label}
              </button>
            ))}
          </div>

        </div>

      </div>


      {/* Grid of Question Papers */}
      {pyqListings.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem', borderRadius: 'var(--radius-lg)' }}>
          <FileQuestion size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>No Question Papers Found</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '1rem' }}>
            Try selecting a different stream filter or upload your own past exam paper!
          </p>
          <button className="btn-primary" onClick={onOpenSellModal}>
            <PlusCircle size={16} /> Upload First PYQ
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {pyqListings.map((item) => {
            const isUnlocked = purchasedDocs[item.id] || item.isFree;

            return (
              <div
                key={item.id}
                className="glass-panel"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  transition: 'all 0.2s ease',
                  border: '1px solid var(--border-light)',
                  position: 'relative'
                }}
              >
                {/* Header Badge Strip */}
                <div style={{ background: 'rgba(15, 22, 36, 0.95)', padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-indigo" style={{ fontSize: '0.7rem' }}>
                    {item.examYear || 'Past Year Paper'}
                  </span>
                  <span className="badge badge-emerald" style={{ fontSize: '0.7rem' }}>
                    ✓ Solved with Answers
                  </span>
                </div>

                {/* Body Content */}
                <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  
                  {/* Stream & Level pill */}
                  <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.6rem' }}>
                    <span style={{ fontSize: '0.72rem', color: '#34D399', fontWeight: 600 }}>
                      {item.level === 'school' ? '🎒 School' : '🎓 College'}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>•</span>
                    <span style={{ fontSize: '0.72rem', color: '#A78BFA', fontWeight: 600 }}>
                      {item.subject}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'white', marginBottom: '0.5rem', lineHeight: 1.35 }}>
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', flex: 1 }}>
                    {item.description}
                  </p>

                  {/* Seller Profile Pill */}
                  <div 
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-md)',
                      padding: '0.6rem 0.8rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <img 
                        src={item.seller?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'} 
                        alt={item.seller?.name} 
                        style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} 
                      />
                      <div>
                        <div style={{ fontWeight: 600, color: 'white', fontSize: '0.82rem' }}>{item.seller?.name}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>📍 {item.seller?.college || item.college}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#FBBF24', fontSize: '0.78rem', fontWeight: 600 }}>
                      <Star size={13} fill="#FBBF24" /> {item.seller?.rating || '4.9'}
                    </div>
                  </div>

                  {/* Pricing + Action Buttons */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-light)', paddingTop: '0.85rem' }}>
                    <div>
                      {item.isFree ? (
                        <div style={{ color: '#34D399', fontWeight: 700, fontSize: '1.1rem' }}>FREE</div>
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem' }}>
                          <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'white' }}>₹{item.sellingPrice}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>₹{item.originalPrice}</span>
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      {/* Sample Preview Button */}
                      {item.sampleContent && (
                        <button
                          onClick={() => setActivePreviewDoc(item)}
                          title="View Sample Qs"
                          style={{
                            background: 'rgba(255, 255, 255, 0.06)',
                            border: '1px solid var(--border-light)',
                            color: 'white',
                            padding: '0.45rem 0.65rem',
                            borderRadius: 'var(--radius-sm)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            fontSize: '0.78rem'
                          }}
                        >
                          <Eye size={14} /> Sample
                        </button>
                      )}

                      {/* Main Action Button */}
                      {isUnlocked ? (
                        <button
                          onClick={() => onOpenReader(item)}
                          className="btn-emerald"
                          style={{ fontSize: '0.8rem', padding: '0.45rem 0.85rem' }}
                        >
                          <Download size={14} /> View PDF
                        </button>
                      ) : (
                        <button
                          onClick={() => setBuyingDoc(item)}
                          className="btn-primary"
                          style={{ fontSize: '0.8rem', padding: '0.45rem 0.85rem' }}
                        >
                          <Zap size={14} /> Buy PYQ
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SAMPLE PREVIEW MODAL */}
      {activePreviewDoc && (
        <div className="modal-overlay" onClick={() => setActivePreviewDoc(null)}>
          <div className="glass-panel" onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '580px', padding: '1.5rem', maxHeight: '85vh', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexShrink: 0 }}>
              <h3 style={{ fontSize: '1.1rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Eye color="#6366F1" size={18} /> Sample Question & Solution Preview
              </h3>
              <button onClick={() => setActivePreviewDoc(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>
            <div style={{ background: '#0B0F19', border: '1px solid var(--border-light)', padding: '1rem', borderRadius: 'var(--radius-md)', flex: 1, overflowY: 'auto', fontFamily: 'monospace', fontSize: '0.85rem', color: '#A78BFA', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
              {activePreviewDoc.sampleContent}
            </div>
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', flexShrink: 0 }}>
              <button className="btn-outline" onClick={() => setActivePreviewDoc(null)}>Close</button>
              <button className="btn-primary" onClick={() => { const doc = activePreviewDoc; setActivePreviewDoc(null); setBuyingDoc(doc); }}>
                Buy Full Question Paper
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BUY CONFIRMATION & SELLER CONTACT MODAL */}
      {buyingDoc && (
        <div className="modal-overlay" onClick={() => setBuyingDoc(null)}>
          <div className="glass-panel" onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '480px', padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Zap color="#10B981" size={20} /> Buy Question Paper
              </h3>
              <button onClick={() => setBuyingDoc(null)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-light)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
              <div style={{ fontWeight: 600, color: 'white', fontSize: '0.95rem', marginBottom: '0.25rem' }}>{buyingDoc.title}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Subject: {buyingDoc.subject} • {buyingDoc.examYear}</div>
              <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Seller Price</span>
                <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#34D399' }}>₹{buyingDoc.sellingPrice}</span>
              </div>
            </div>

            {/* Seller Contact Info Card */}
            <div style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#A78BFA', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                Seller Information
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <img src={buyingDoc.seller?.avatar} alt={buyingDoc.seller?.name} style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'white', fontSize: '0.88rem' }}>{buyingDoc.seller?.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>📍 {buyingDoc.seller?.college || buyingDoc.college}</div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <button className="btn-emerald" onClick={() => handleBuyConfirm(buyingDoc)} style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
                <ShieldCheck size={18} /> Confirm Payment & Unlock PDF (₹{buyingDoc.sellingPrice})
              </button>
              <button className="btn-outline" onClick={() => setBuyingDoc(null)} style={{ width: '100%', justifyContent: 'center' }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS UNLOCKED MODAL */}
      {purchasingSuccessDoc && (
        <div className="modal-overlay" onClick={() => setPurchasingSuccessDoc(null)}>
          <div className="glass-panel" onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '440px', padding: '2rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', border: '2px solid #10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
              <CheckCircle size={32} color="#10B981" />
            </div>
            <h3 style={{ color: 'white', fontSize: '1.25rem', marginBottom: '0.5rem' }}>Question Paper Unlocked!</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
              You now have full access to <strong>{purchasingSuccessDoc.title}</strong> and its official solution key.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <button className="btn-emerald" onClick={() => { const doc = purchasingSuccessDoc; setPurchasingSuccessDoc(null); onOpenReader(doc); }}>
                <Download size={16} /> Read & Download PDF Now
              </button>
              <button className="btn-outline" onClick={() => { const doc = purchasingSuccessDoc; setPurchasingSuccessDoc(null); onOpenPrintService(doc); }}>
                <Printer size={16} /> Order Hardcopy Print Delivery
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
