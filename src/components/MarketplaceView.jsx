import React, { useState } from 'react';
import { 
  BookOpen, 
  FileText, 
  Sparkles, 
  Printer, 
  Eye, 
  MapPin, 
  Star, 
  Heart, 
  Tag, 
  SlidersHorizontal,
  Zap,
  CheckCircle,
  Download,
  Share2,
  GraduationCap,
  School
} from 'lucide-react';
import { EDUCATION_LEVELS, STREAMS_DATA } from '../data/mockData';

export default function MarketplaceView({
  listings,
  searchQuery,
  selectedCollege,
  onOpenReader,
  onOpenPrintService,
  onOpenAiTools,
  onOpenSellModal
}) {
  const [selectedLevel, setSelectedLevel] = useState('all'); // 'all', 'school', 'college'
  const [selectedStream, setSelectedStream] = useState('all'); // 'all', 'science-pcm', 'science-pcb', 'commerce', 'humanities', 'cs-it', 'medical', 'core-engg'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSemester, setSelectedSemester] = useState('all');
  const [selectedPriceFilter, setSelectedPriceFilter] = useState('all');
  const [activeSubjectTag, setActiveSubjectTag] = useState('all');
  const [savedListingIds, setSavedListingIds] = useState([]);

  const toggleSave = (id) => {
    setSavedListingIds((prev) => 
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Filter listings based on level, stream, category, college, search query, semester, subject, and price
  const filteredListings = listings.filter((item) => {
    // Search match
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchSubject = item.subject.toLowerCase().includes(q);
      const matchAuthor = item.author.toLowerCase().includes(q);
      const matchCollege = item.college.toLowerCase().includes(q);
      if (!matchTitle && !matchSubject && !matchAuthor && !matchCollege) return false;
    }

    // Education Level match (school vs college)
    if (selectedLevel !== 'all' && item.level && item.level !== selectedLevel) return false;

    // Stream match
    if (selectedStream !== 'all' && item.stream && item.stream !== selectedStream) return false;

    // Category match
    if (selectedCategory === 'books' && item.category !== 'book') return false;
    if (selectedCategory === 'digital' && item.category !== 'digital-notes') return false;
    if (selectedCategory === 'physical' && item.category !== 'physical-notes') return false;
    if (selectedCategory === 'question-paper' && item.category !== 'question-paper') return false;
    if (selectedCategory === 'free' && !item.isFree) return false;

    // Semester match
    if (selectedSemester !== 'all' && !item.semester.includes(selectedSemester)) return false;

    // Subject tag match
    if (activeSubjectTag !== 'all' && !item.subject.toLowerCase().includes(activeSubjectTag.toLowerCase())) return false;

    // Price match
    if (selectedPriceFilter === 'free' && !item.isFree) return false;
    if (selectedPriceFilter === 'under100' && item.sellingPrice > 100) return false;
    if (selectedPriceFilter === '100-300' && (item.sellingPrice < 100 || item.sellingPrice > 300)) return false;

    return true;
  });

  const subjectTags = ['All', 'Physics', 'Accountancy', 'DBMS', 'Anatomy', 'History', 'Operating Systems', 'Thermodynamics'];

  return (
    <div style={{ padding: '1.5rem', maxWidth: '1450px', margin: '0 auto' }}>
      
      {/* Hero Marketplace Banner */}
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(18, 24, 38, 0.95) 0%, rgba(30, 27, 75, 0.6) 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', right: '-40px', top: '-40px', width: '250px', height: '250px', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div style={{ maxWidth: '720px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <span className="badge badge-indigo">
                <Zap size={13} /> School & College Student Marketplace
              </span>
              <span className="badge badge-emerald">
                🎒 Class 9–12 & 🎓 Higher Education
              </span>
              {selectedCollege && (
                <span className="badge badge-purple">
                  📍 {selectedCollege.name}
                </span>
              )}
            </div>
            <h1 style={{ fontSize: '2.1rem', marginBottom: '0.75rem', lineHeight: '1.2' }}>
              Used Books & Verified Notes for <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>All Streams & Classes</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
              From <b>Class 10 Board PYQs & Class 12 Science/Commerce NCERT Notes</b> to <b>B.Tech, MBBS, B.Com & BA University Textbooks</b>. Buy second-hand, download digital notes, or get spiral copies delivered!
            </p>
          </div>

          {/* Quick Action Hub Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: '240px' }}>
            <button className="btn-primary" onClick={onOpenSellModal}>
              <BookOpen size={18} /> Sell Book / Upload Notes
            </button>
            <button className="btn-emerald" onClick={() => onOpenPrintService(filteredListings[0])}>
              <Printer size={18} /> Print Any PDF Document
            </button>
          </div>
        </div>
      </div>

      {/* Primary Level Selector Tabs: School vs College */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Education Level:</span>
        <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255, 255, 255, 0.04)', padding: '0.3rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
          {EDUCATION_LEVELS.map((lvl) => {
            const isLvlSelected = selectedLevel === lvl.id;
            return (
              <button
                key={lvl.id}
                onClick={() => setSelectedLevel(lvl.id)}
                style={{
                  background: isLvlSelected ? 'rgba(99, 102, 241, 0.25)' : 'transparent',
                  color: isLvlSelected ? '#A78BFA' : 'var(--text-secondary)',
                  border: isLvlSelected ? '1px solid #6366F1' : 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.45rem 0.9rem',
                  fontWeight: isLvlSelected ? 700 : 500,
                  fontSize: '0.82rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {lvl.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stream Filter Pills */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.75rem', marginBottom: '1.25rem' }}>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600, whiteSpace: 'nowrap' }}>Streams:</span>
        {STREAMS_DATA.map((st) => {
          const isStActive = selectedStream === st.id;
          return (
            <button
              key={st.id}
              onClick={() => setSelectedStream(st.id)}
              style={{
                background: isStActive ? 'var(--gradient-primary)' : 'rgba(255, 255, 255, 0.04)',
                border: isStActive ? 'none' : '1px solid var(--border-light)',
                color: isStActive ? 'white' : 'var(--text-secondary)',
                borderRadius: '9999px',
                padding: '0.4rem 0.85rem',
                fontSize: '0.8rem',
                fontWeight: isStActive ? 600 : 400,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease'
              }}
            >
              {st.label}
            </button>
          );
        })}
      </div>

      {/* Filter Toolbar */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
        
        {/* Main Category Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255, 255, 255, 0.03)', padding: '0.3rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', overflowX: 'auto' }}>
            {[
              { id: 'all', label: 'All Items', icon: BookOpen },
              { id: 'question-paper', label: 'Past PYQs 📜', icon: FileText },
              { id: 'books', label: 'Used Books', icon: BookOpen },
              { id: 'digital', label: 'Digital Notes (PDF)', icon: FileText },
              { id: 'physical', label: 'Physical Notes', icon: FileText },
              { id: 'free', label: 'Free Materials 🆓', icon: Tag }
            ].map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    background: isSelected ? 'var(--gradient-primary)' : 'transparent',
                    color: isSelected ? 'white' : 'var(--text-secondary)',
                    border: 'none',
                    borderRadius: 'var(--radius-sm)',
                    padding: '0.5rem 1rem',
                    fontWeight: isSelected ? 600 : 500,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <Icon size={15} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Additional Filter Dropdowns */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <SlidersHorizontal size={15} /> Filters:
            </div>

            {/* Semester / Class Dropdown */}
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              style={{ background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', color: 'white', padding: '0.45rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', outline: 'none' }}
            >
              <option value="all">All Grades / Semesters</option>
              <option value="12">Class 12 / Sem 2</option>
              <option value="10">Class 10 Board</option>
              <option value="3">Semester 3</option>
              <option value="4">Semester 4</option>
            </select>

            {/* Price Filter Dropdown */}
            <select
              value={selectedPriceFilter}
              onChange={(e) => setSelectedPriceFilter(e.target.value)}
              style={{ background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', color: 'white', padding: '0.45rem 0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', outline: 'none' }}
            >
              <option value="all">Any Price Range</option>
              <option value="free">FREE Materials Only</option>
              <option value="under100">Under ₹100</option>
              <option value="100-300">₹100 – ₹300</option>
            </select>
          </div>
        </div>

        {/* Quick Subject Tags */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>Subject Tags:</span>
          {subjectTags.map((tag) => {
            const isTagActive = (tag === 'All' && activeSubjectTag === 'all') || activeSubjectTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setActiveSubjectTag(tag === 'All' ? 'all' : tag)}
                style={{
                  background: isTagActive ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                  border: isTagActive ? '1px solid #6366F1' : '1px solid var(--border-light)',
                  color: isTagActive ? '#A78BFA' : 'var(--text-secondary)',
                  borderRadius: '9999px',
                  padding: '0.25rem 0.75rem',
                  fontSize: '0.78rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease'
                }}
              >
                {tag}
              </button>
            );
          })}
        </div>

      </div>

      {/* Grid of Listings */}
      {filteredListings.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <BookOpen size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
          <h3>No study materials found matching your filters</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Try selecting "All Streams" or "All Levels".
          </p>
        </div>
      ) : (
        <div className="grid-marketplace">
          {filteredListings.map((item) => {
            const isSaved = savedListingIds.includes(item.id);
            const discountPercent = item.originalPrice > 0 
              ? Math.round(((item.originalPrice - item.sellingPrice) / item.originalPrice) * 100) 
              : 0;

            return (
              <div 
                key={item.id} 
                className="glass-panel animate-fade-in" 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  justify: 'space-between', 
                  overflow: 'hidden',
                  transition: 'transform 0.2s ease, border-color 0.2s ease',
                  position: 'relative'
                }}
              >
                {/* Top Image Preview & Badges */}
                <div style={{ position: 'relative', height: '180px', overflow: 'hidden', background: '#0F1624' }}>
                  <img 
                    src={item.images[0]} 
                    alt={item.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} 
                  />
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(11, 15, 25, 0.95) 100%)' }} />

                  {/* Level & Format Badge */}
                  <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                    {item.level === 'school' ? (
                      <span className="badge badge-emerald">🎒 School</span>
                    ) : (
                      <span className="badge badge-indigo">🎓 College</span>
                    )}
                    {item.isFree ? (
                      <span className="badge badge-emerald">FREE</span>
                    ) : item.category === 'book' ? (
                      <span className="badge badge-purple">Used Book</span>
                    ) : (
                      <span className="badge badge-amber">Notes</span>
                    )}
                  </div>

                  {/* Save Heart Button */}
                  <button
                    onClick={() => toggleSave(item.id)}
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      background: 'rgba(11, 15, 25, 0.7)',
                      border: '1px solid var(--border-light)',
                      borderRadius: '50%',
                      width: '32px',
                      height: '32px',
                      display: 'flex',
                      alignItems: 'center',
                      justify: 'center',
                      cursor: 'pointer',
                      color: isSaved ? '#F43F5E' : 'white'
                    }}
                  >
                    <Heart size={16} fill={isSaved ? '#F43F5E' : 'none'} />
                  </button>

                  {/* Pricing Tag Overlay */}
                  <div style={{ position: 'absolute', bottom: '10px', left: '12px', display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                    {item.isFree ? (
                      <span style={{ fontSize: '1.4rem', fontWeight: 800, color: '#34D399' }}>₹0 FREE</span>
                    ) : (
                      <>
                        <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white' }}>₹{item.sellingPrice}</span>
                        {item.originalPrice > 0 && (
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                            ₹{item.originalPrice}
                          </span>
                        )}
                        {discountPercent > 0 && (
                          <span className="badge badge-emerald" style={{ fontSize: '0.65rem' }}>
                            {discountPercent}% OFF
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Card Content Body */}
                <div style={{ padding: '1.25rem', flex: '1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    {/* Course & Semester / Class Info */}
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span style={{ color: '#818CF8', fontWeight: 600 }}>{item.subject}</span>
                      <span>•</span>
                      <span>{item.course}</span>
                    </div>

                    {/* Title */}
                    <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: '0.5rem', lineHeight: '1.3', color: 'white' }}>
                      {item.title}
                    </h3>

                    {/* Author & College / School */}
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                      {item.college} • By {item.author}
                    </p>

                    {/* Seller Profile & Location */}
                    <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border-light)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <img src={item.seller.avatar} alt={item.seller.name} style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} />
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                          <span style={{ fontWeight: 600, color: 'white' }}>{item.seller.name}</span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem', color: '#FBBF24' }}>
                        <Star size={12} fill="#FBBF24" /> {item.seller.rating}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons Grid */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    
                    {/* Primary Buttons */}
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button 
                        className="btn-primary" 
                        onClick={() => onOpenReader(item)}
                        style={{ flex: 1, fontSize: '0.8rem', padding: '0.5rem', justifyContent: 'center' }}
                      >
                        <Eye size={14} /> Read Online
                      </button>

                      <button 
                        className="btn-emerald" 
                        onClick={() => onOpenPrintService(item)}
                        style={{ flex: 1, fontSize: '0.8rem', padding: '0.5rem', justifyContent: 'center' }}
                      >
                        <Printer size={14} /> Print Copy
                      </button>
                    </div>

                    {/* Secondary Action: AI Tools */}
                    <button
                      className="btn-outline"
                      onClick={() => onOpenAiTools(item)}
                      style={{ fontSize: '0.78rem', padding: '0.4rem', justifyContent: 'center', color: '#A78BFA', borderColor: 'rgba(139, 92, 246, 0.3)' }}
                    >
                      <Sparkles size={13} /> Process with AI Assistant
                    </button>

                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
