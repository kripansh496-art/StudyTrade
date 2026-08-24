import React, { useState } from 'react';
import { 
  User, 
  Wallet, 
  BookOpen, 
  Camera, 
  Printer, 
  FileText, 
  TrendingUp, 
  ArrowDownRight, 
  ArrowUpRight, 
  Eye, 
  Sparkles, 
  CheckCircle, 
  Clock, 
  Share2, 
  Tag 
} from 'lucide-react';

export default function StudentDashboardView({ 
  user, 
  userListings, 
  onOpenReader, 
  onOpenPrintService, 
  onOpenAiTools, 
  onOpenScanner 
}) {
  const [activeTab, setActiveTab] = useState('listings'); // 'listings', 'scanned', 'orders', 'wallet'
  const [withdrawSuccess, setWithdrawSuccess] = useState(false);

  const handleWithdraw = () => {
    setWithdrawSuccess(true);
    setTimeout(() => setWithdrawSuccess(false), 4000);
  };

  return (
    <div style={{ padding: '1.5rem', maxWidth: '1450px', margin: '0 auto' }}>
      
      {/* Student Profile Banner */}
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(18, 24, 38, 0.95) 0%, rgba(30, 27, 75, 0.7) 100%)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <img 
            src={user.avatar} 
            alt={user.name} 
            style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #6366F1', boxShadow: 'var(--shadow-glow)' }} 
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
              <h2 style={{ fontSize: '1.8rem', color: 'white', fontWeight: 800 }}>{user.name}</h2>
              <span className="badge badge-emerald">Verified Student</span>
            </div>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              🎓 {user.college} • {user.course} ({user.semester})
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Roll No: {user.rollNo}
            </div>
          </div>
        </div>

        {/* Wallet Balance Summary Card */}
        <div style={{ background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-accent)', padding: '1.25rem 1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '260px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Wallet Balance</span>
            <Wallet size={16} color="#34D399" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#34D399' }}>
            ₹{user.wallet.availableBalance}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between' }}>
            <span>Total Earned: ₹{user.wallet.totalEarned}</span>
            <span>Fee Paid: ₹{user.wallet.platformFeePaid}</span>
          </div>

          <button 
            className="btn-emerald" 
            onClick={handleWithdraw}
            style={{ marginTop: '0.5rem', padding: '0.4rem', fontSize: '0.8rem', justifyContent: 'center' }}
          >
            <ArrowUpRight size={14} /> Withdraw to UPI
          </button>

          {withdrawSuccess && (
            <div style={{ fontSize: '0.72rem', color: '#34D399', textAlign: 'center', marginTop: '0.2rem' }}>
              ✓ ₹{user.wallet.availableBalance} transferred to UPI ID!
            </div>
          )}
        </div>

      </div>

      {/* Impact Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Books Sold', val: user.stats.booksSold, icon: BookOpen, color: '#6366F1' },
          { label: 'Notes Shared', val: user.stats.notesShared, icon: FileText, color: '#10B981' },
          { label: 'Camera Scanned Docs', val: user.stats.scannedDocs, icon: Camera, color: '#F59E0B' },
          { label: 'Paper Pages Saved 🌱', val: user.stats.pagesSaved, icon: TrendingUp, color: '#8B5CF6' }
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="glass-panel" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '45px', height: '45px', borderRadius: '12px', background: `${stat.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={22} color={stat.color} />
              </div>
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white' }}>{stat.val}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{stat.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dashboard Sub-Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', background: 'rgba(255, 255, 255, 0.03)', padding: '0.3rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', overflowX: 'auto' }}>
        {[
          { id: 'listings', label: '📚 My Listings (Book & Notes)', icon: BookOpen },
          { id: 'scanned', label: '📷 My Scanned Documents', icon: Camera },
          { id: 'orders', label: '🖨️ Active Print Orders', icon: Printer },
          { id: 'wallet', label: '💰 Earnings & Commission Breakdown', icon: Wallet }
        ].map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: isSelected ? 'var(--gradient-primary)' : 'transparent',
                color: isSelected ? 'white' : 'var(--text-secondary)',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                padding: '0.6rem 1.1rem',
                fontWeight: isSelected ? 600 : 500,
                fontSize: '0.85rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease'
              }}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: My Listings */}
      {activeTab === 'listings' && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpen color="#6366F1" size={20} /> My Active Marketplace Listings
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {userListings.map((item) => (
              <div 
                key={item.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img src={item.images[0]} alt={item.title} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                      <span className="badge badge-emerald">Available</span>
                      <span style={{ fontSize: '0.78rem', color: '#818CF8', fontWeight: 600 }}>{item.subject}</span>
                    </div>
                    <h4 style={{ color: 'white', fontSize: '1rem' }}>{item.title}</h4>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      Selling Price: ₹{item.sellingPrice} (Original: ₹{item.originalPrice})
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn-primary" onClick={() => onOpenReader(item)} style={{ padding: '0.45rem 0.8rem', fontSize: '0.8rem' }}>
                    <Eye size={14} /> View Reader
                  </button>
                  <button className="btn-outline" onClick={() => onOpenPrintService(item)} style={{ padding: '0.45rem 0.8rem', fontSize: '0.8rem' }}>
                    <Printer size={14} /> Print Test
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: My Scanned Documents */}
      {activeTab === 'scanned' && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Camera color="#F59E0B" size={20} /> My Camera Scanned Documents
            </h3>
            <button className="btn-emerald" onClick={onOpenScanner}>
              📷 Open Camera Scanner
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
            {user.scannedDocs.map((doc) => (
              <div 
                key={doc.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justify: 'space-between'
                }}
              >
                <div>
                  <img src={doc.thumbnail} alt={doc.title} style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '8px', marginBottom: '0.75rem' }} />
                  <h4 style={{ color: 'white', fontSize: '0.98rem', marginBottom: '0.3rem' }}>{doc.title}</h4>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                    Scanned on {doc.date} • {doc.pageCount} Pages
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    {doc.summaryText}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    className="btn-outline" 
                    onClick={() => onOpenAiTools(doc)}
                    style={{ flex: 1, fontSize: '0.78rem', padding: '0.4rem', color: '#A78BFA', borderColor: 'rgba(139, 92, 246, 0.4)', justifyContent: 'center' }}
                  >
                    <Sparkles size={13} /> AI Study
                  </button>
                  <button 
                    className="btn-emerald" 
                    onClick={() => onOpenPrintService(doc)}
                    style={{ flex: 1, fontSize: '0.78rem', padding: '0.4rem', justifyContent: 'center' }}
                  >
                    <Printer size={13} /> Print
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Print Orders Tracker */}
      {activeTab === 'orders' && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Printer color="#10B981" size={20} /> Active Physical Print Orders
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {user.printOrders.map((ord) => (
              <div 
                key={ord.id}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  display: 'flex',
                  justify: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem' }}>
                    <span className="badge badge-emerald">{ord.status}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Order #{ord.id}</span>
                  </div>
                  <h4 style={{ color: 'white', fontSize: '1.05rem' }}>{ord.docTitle}</h4>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    {ord.pageCount} Pages • {ord.paperType} • {ord.binding}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#818CF8', marginTop: '0.2rem' }}>
                    📍 {ord.deliveryMethod}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#34D399' }}>₹{ord.totalCost}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Ordered on {ord.orderDate}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Wallet & Monetization */}
      {activeTab === 'wallet' && (
        <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.2rem', color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Wallet color="#34D399" size={20} /> Monetization & Earnings Breakdown
          </h3>

          <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1.25rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', color: '#34D399', fontSize: '0.9rem' }}>
            💡 <b>How StudyTrade Earnings Work:</b> You set your selling price for books & notes. Platform takes a transparent 10% commission. (Example: Book sold for ₹300 → You earn ₹270, Platform ₹30).
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ background: 'rgba(255, 255, 255, 0.05)', borderBottom: '1px solid var(--border-light)', textAlign: 'left' }}>
                <th style={{ padding: '0.85rem' }}>Item Sold</th>
                <th style={{ padding: '0.85rem' }}>Gross Price</th>
                <th style={{ padding: '0.85rem' }}>Platform Fee (10%)</th>
                <th style={{ padding: '0.85rem' }}>Net Payout to You</th>
                <th style={{ padding: '0.85rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '0.85rem', fontWeight: 600 }}>Operating Systems Book</td>
                <td style={{ padding: '0.85rem' }}>₹300</td>
                <td style={{ padding: '0.85rem', color: '#FB7185' }}>-₹30</td>
                <td style={{ padding: '0.85rem', color: '#34D399', fontWeight: 700 }}>₹270</td>
                <td style={{ padding: '0.85rem' }}><span className="badge badge-emerald">Paid to UPI</span></td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '0.85rem', fontWeight: 600 }}>DBMS Master PDF Notes</td>
                <td style={{ padding: '0.85rem' }}>₹50</td>
                <td style={{ padding: '0.85rem', color: '#FB7185' }}>-₹5</td>
                <td style={{ padding: '0.85rem', color: '#34D399', fontWeight: 700 }}>₹45</td>
                <td style={{ padding: '0.85rem' }}><span className="badge badge-emerald">Paid to UPI</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}
