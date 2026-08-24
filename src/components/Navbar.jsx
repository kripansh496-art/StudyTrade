import React from 'react';
import { 
  BookOpen, 
  Camera, 
  Sparkles, 
  Printer, 
  GraduationCap, 
  User, 
  PlusCircle, 
  Search, 
  MapPin, 
  Wallet,
  ShieldCheck,
  ChevronDown,
  FileQuestion
} from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  selectedCollege, 
  onOpenCollegeModal, 
  searchQuery, 
  setSearchQuery, 
  onOpenSellModal,
  onOpenCopyrightModal,
  user
}) {
  const navItems = [
    { id: 'marketplace', label: 'Marketplace', icon: BookOpen, badge: null },
    { id: 'question-papers', label: 'Question Papers', icon: FileQuestion, badge: 'PYQs & Solutions' },
    { id: 'scanner', label: 'Scan Notes', icon: Camera, badge: 'Cam to PDF' },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Sparkles, badge: 'AI 2.0' },
    { id: 'print-service', label: 'Print Copy', icon: Printer, badge: 'Delivered' },
    { id: 'college-hub', label: 'College Hub', icon: GraduationCap, badge: null },
    { id: 'dashboard', label: 'My Study Trade', icon: User, badge: null }
  ];


  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50 }} className="glass-panel" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none', background: 'rgba(11, 15, 25, 0.92)', backdropFilter: 'blur(16px)' }}>
      {/* Top Banner Bar */}
      <div style={{ background: 'linear-gradient(90deg, rgba(99, 102, 241, 0.15), rgba(16, 185, 129, 0.15))', borderBottom: '1px solid var(--border-light)', padding: '0.4rem 1.5rem', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
          <span className="badge badge-emerald">Campus Live</span>
          <span>⚡ Exchange physical used books, digital notes & get print copies delivered to your door!</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <button 
            onClick={onOpenCopyrightModal}
            style={{ background: 'none', border: 'none', color: '#A78BFA', cursor: 'pointer', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
          >
            <ShieldCheck size={14} /> Copyright & Safety Policy
          </button>
          <div style={{ color: 'var(--text-muted)' }}>•</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#34D399', fontWeight: 600 }}>
            <Wallet size={14} /> ₹{user?.wallet?.availableBalance} Earnings
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div style={{ padding: '0.8rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', flexWrap: 'wrap' }}>
        
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('marketplace')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
        >
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-glow)' }}>
            <BookOpen size={24} color="white" />
          </div>
          <div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'var(--font-heading)', background: 'linear-gradient(135deg, #FFFFFF 0%, #C7D2FE 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Study Trade
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '-3px', letterSpacing: '0.05em' }}>
              BUY • SELL • SCAN • PRINT
            </div>
          </div>
        </div>

        {/* College Selector Button */}
        <button 
          onClick={onOpenCollegeModal}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-light)', padding: '0.45rem 0.9rem', borderRadius: '9999px', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.85rem' }}
        >
          <MapPin size={15} color="#6366F1" />
          <span style={{ fontWeight: 600, maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {selectedCollege ? selectedCollege.name : 'Select Campus College'}
          </span>
          <ChevronDown size={14} color="var(--text-muted)" />
        </button>

        {/* Search Bar */}
        <div style={{ flex: '1', minWidth: '220px', maxWidth: '380px', position: 'relative' }}>
          <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search books, notes, DBMS, PYQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              background: 'rgba(15, 22, 36, 0.9)',
              border: '1px solid var(--border-light)',
              borderRadius: '9999px',
              padding: '0.5rem 1rem 0.5rem 2.4rem',
              color: 'white',
              fontSize: '0.85rem',
              outline: 'none'
            }}
          />
        </div>

        {/* Quick Action + User Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button 
            className="btn-emerald"
            onClick={onOpenSellModal}
            style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
          >
            <PlusCircle size={16} /> Sell / Share
          </button>

          <button
            onClick={() => setActiveTab('dashboard')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-light)', padding: '0.35rem 0.75rem 0.35rem 0.35rem', borderRadius: '9999px', cursor: 'pointer', color: 'white' }}
          >
            <img src={user.avatar} alt={user.name} style={{ width: '30px', height: '30px', borderRadius: '50%', objectFit: 'cover' }} />
            <div style={{ textAlign: 'left', fontSize: '0.8rem' }}>
              <div style={{ fontWeight: 600 }}>{user.name.split(' ')[0]}</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{user.semester}</div>
            </div>
          </button>
        </div>

      </div>

      {/* Navigation Sub-Tabs */}
      <div style={{ borderTop: '1px solid var(--border-light)', padding: '0 1.5rem', display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                background: 'none',
                border: 'none',
                borderBottom: isActive ? '3px solid #6366F1' : '3px solid transparent',
                padding: '0.75rem 1rem',
                color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 500,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease'
              }}
            >
              <Icon size={17} color={isActive ? '#6366F1' : 'currentColor'} />
              <span>{item.label}</span>
              {item.badge && (
                <span className="badge badge-purple" style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
}


