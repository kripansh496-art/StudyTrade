import React, { useState } from 'react';
import { 
  BookOpen, 
  UploadCloud, 
  FileText, 
  DollarSign, 
  ShieldCheck, 
  X, 
  CheckCircle, 
  Image as ImageIcon,
  School,
  GraduationCap,
  Trophy
} from 'lucide-react';

import confetti from 'canvas-confetti';

export default function SellUploadModal({ onClose, onAddListing, user }) {
  const [level, setLevel] = useState('college'); // 'school', 'college'
  const [stream, setStream] = useState('cs-it');
  const [category, setCategory] = useState('book'); // 'book', 'digital-notes', 'physical-notes'
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [subject, setSubject] = useState('DBMS');
  const [semester, setSemester] = useState('Semester 3');
  const [condition, setCondition] = useState('Good');
  const [originalPrice, setOriginalPrice] = useState('600');
  const [sellingPrice, setSellingPrice] = useState('200');
  const [isFree, setIsFree] = useState(false);
  const [description, setDescription] = useState('');
  const [copyrightDeclared, setCopyrightDeclared] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !subject) return;
    if (!copyrightDeclared) {
      alert("Please confirm the copyright declaration checkbox!");
      return;
    }

    const newListing = {
      id: `item-${Date.now()}`,
      title,
      category,
      level,
      stream,
      author: author || user.name,
      subject,
      college: user.college,
      course: user.course,
      semester,
      condition,
      originalPrice: isFree ? 0 : parseInt(originalPrice) || 0,
      sellingPrice: isFree ? 0 : parseInt(sellingPrice) || 0,
      isFree,
      format: category === 'book' ? 'Physical Book' : category === 'digital-notes' ? 'Digital PDF' : 'Physical Spiral Notes',
      location: 'Near Campus Desk',
      deliveryOptions: ['Campus Pickup Point', 'Home Delivery'],
      seller: {
        name: user.name,
        avatar: user.avatar,
        rating: 5.0,
        salesCount: 1,
        college: user.college
      },
      images: [
        category === 'book' 
          ? 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80'
          : 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&auto=format&fit=crop&q=80'
      ],
      description: description || `Uploaded material for ${subject}.`,
      uploadedAt: 'Just now',
      likesCount: 1,
      pageCount: category === 'book' ? 500 : 45
    };

    onAddListing(newListing);
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.5 } });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="glass-panel animate-fade-in" style={{ width: '100%', maxWidth: '640px', padding: '1.75rem', maxHeight: '90vh', overflowY: 'auto' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
          <h3 style={{ fontSize: '1.3rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpen color="#6366F1" size={22} /> Sell Book / Upload Student Notes
          </h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Level Selector: School vs College vs Competitive */}
          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Education Level</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => { setLevel('school'); setSemester('Class 12'); }}
                style={{
                  background: level === 'school' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                  border: level === 'school' ? '1px solid #10B981' : '1px solid var(--border-light)',
                  color: level === 'school' ? '#34D399' : 'var(--text-secondary)',
                  padding: '0.6rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: level === 'school' ? 600 : 400,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem'
                }}
              >
                <School size={15} /> 🎒 School
              </button>

              <button
                type="button"
                onClick={() => { setLevel('college'); setSemester('Semester 3'); }}
                style={{
                  background: level === 'college' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                  border: level === 'college' ? '1px solid #6366F1' : '1px solid var(--border-light)',
                  color: level === 'college' ? '#A78BFA' : 'var(--text-secondary)',
                  padding: '0.6rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: level === 'college' ? 600 : 400,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem'
                }}
              >
                <GraduationCap size={15} /> 🎓 College
              </button>

              <button
                type="button"
                onClick={() => { setLevel('competitive'); setSemester('Competitive Exam'); setStream('competitive-jee'); }}
                style={{
                  background: level === 'competitive' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                  border: level === 'competitive' ? '1px solid #F59E0B' : '1px solid var(--border-light)',
                  color: level === 'competitive' ? '#FBBF24' : 'var(--text-secondary)',
                  padding: '0.6rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.78rem',
                  fontWeight: level === 'competitive' ? 600 : 400,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem'
                }}
              >
                <Trophy size={15} /> 🏆 Competitive
              </button>
            </div>
          </div>

          {/* Stream Selector */}
          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>Academic Stream / Exam Target</label>
            <select
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.5rem', color: 'white', fontSize: '0.82rem', outline: 'none' }}
            >
              <option value="competitive-jee">🎯 JEE Main & Advanced (Engineering)</option>
              <option value="competitive-neet">🩺 NEET-UG (Medical Entrance)</option>
              <option value="competitive-gate">💻 GATE CS & Engineering (PG Entrance)</option>
              <option value="competitive-upsc">🏛️ UPSC Civil Services (IAS/IPS/IFS)</option>
              <option value="competitive-cuet">🎓 CUET-UG & PG (Central Universities)</option>
              <option value="science-pcm">🔬 Science (PCM - Physics, Chem, Math)</option>
              <option value="science-pcb">🧬 Science (PCB - Bio, Chem, Physics)</option>
              <option value="commerce">📊 Commerce, CA & Accounts</option>
              <option value="humanities">🎨 Arts & Humanities (Pol Sci, History)</option>
              <option value="cs-it">💻 Computer Science & IT</option>
              <option value="medical">🩺 Medical & Pharmacy (MBBS, B.Pharm)</option>
              <option value="core-engg">⚙️ Core Engineering (Mech, Civil, Electrical)</option>
            </select>
          </div>


          {/* Material Category Type */}
          <div>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>What are you listing?</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
              {[
                { id: 'book', label: '📖 Used Textbook' },
                { id: 'digital-notes', label: '📄 Digital Notes (PDF)' },
                { id: 'physical-notes', label: '📘 Physical Spiral Notes' },
                { id: 'question-paper', label: '📜 Past Question Paper / PYQ' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  style={{
                    background: category === cat.id ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                    border: category === cat.id ? '1px solid #6366F1' : '1px solid var(--border-light)',
                    color: category === cat.id ? '#A78BFA' : 'var(--text-secondary)',
                    padding: '0.6rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.8rem',
                    fontWeight: category === cat.id ? 600 : 400,
                    cursor: 'pointer'
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Title & Author */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Class 12 Physics Notes or DBMS Book"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.5rem', color: 'white', fontSize: '0.82rem', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>Author / Creator</label>
              <input
                type="text"
                placeholder="e.g. NCERT, HC Verma, or Yourself"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.5rem', color: 'white', fontSize: '0.82rem', outline: 'none' }}
              />
            </div>
          </div>

          {/* Subject & Grade/Semester */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>Subject Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Physics, Accountancy, Anatomy"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.5rem', color: 'white', fontSize: '0.82rem', outline: 'none' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>{level === 'school' ? 'Grade / Class' : 'Semester'}</label>
              <select
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.5rem', color: 'white', fontSize: '0.82rem', outline: 'none' }}
              >
                {level === 'school' ? (
                  <>
                    <option value="Class 12">Class 12</option>
                    <option value="Class 11">Class 11</option>
                    <option value="Class 10 Board">Class 10 Board</option>
                    <option value="Class 9">Class 9</option>
                  </>
                ) : (
                  <>
                    <option value="Semester 1">Semester 1</option>
                    <option value="Semester 2">Semester 2</option>
                    <option value="Semester 3">Semester 3</option>
                    <option value="Semester 4">Semester 4</option>
                    <option value="Semester 5">Semester 5</option>
                    <option value="Semester 6">Semester 6</option>
                  </>
                )}
              </select>
            </div>
          </div>

          {/* Price & Free Checkbox */}
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <input 
                type="checkbox" 
                id="isFree" 
                checked={isFree} 
                onChange={(e) => setIsFree(e.target.checked)} 
                style={{ width: '16px', height: '16px', accentColor: '#10B981', cursor: 'pointer' }}
              />
              <label htmlFor="isFree" style={{ fontSize: '0.85rem', fontWeight: 600, color: '#34D399', cursor: 'pointer' }}>
                Share for FREE 🆓 (Community Contribution)
              </label>
            </div>

            {!isFree && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '0.5rem' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Selling Price (₹)</label>
                  <input
                    type="number"
                    value={sellingPrice}
                    onChange={(e) => setSellingPrice(e.target.value)}
                    style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.45rem', color: 'white', fontSize: '0.85rem', outline: 'none' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Original MRP (₹)</label>
                  <input
                    type="number"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.45rem', color: 'white', fontSize: '0.85rem', outline: 'none' }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Copyright Declaration Checkbox */}
          <div style={{ background: 'rgba(139, 92, 246, 0.1)', border: '1px solid rgba(139, 92, 246, 0.3)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <input
              type="checkbox"
              id="copyrightCheck"
              checked={copyrightDeclared}
              onChange={(e) => setCopyrightDeclared(e.target.checked)}
              style={{ marginTop: '3px', width: '16px', height: '16px', accentColor: '#8B5CF6', cursor: 'pointer' }}
            />
            <label htmlFor="copyrightCheck" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', cursor: 'pointer', lineHeight: '1.4' }}>
              <b>Copyright Policy Declaration:</b> I confirm that this material is either my original student-created handwritten note or a physical second-hand book copy that I legally own.
            </label>
          </div>

          <button className="btn-primary" type="submit" style={{ justifyContent: 'center', padding: '0.75rem', fontSize: '0.95rem', marginTop: '0.5rem' }}>
            <UploadCloud size={18} /> Publish Listing to Study Trade
          </button>

        </form>

      </div>
    </div>
  );
}
