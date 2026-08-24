import React, { useState } from 'react';
import { 
  GraduationCap, 
  School,
  Folder, 
  FolderOpen, 
  ChevronRight, 
  BookOpen, 
  FileText, 
  PlusCircle, 
  Users, 
  CheckCircle,
  Eye,
  Printer
} from 'lucide-react';

export default function CollegeHubView({ 
  colleges, 
  listings, 
  onOpenReader, 
  onOpenPrintService, 
  onOpenSellModal 
}) {
  const [selectedCollegeId, setSelectedCollegeId] = useState(colleges[0].id);
  const [selectedCourseCode, setSelectedCourseCode] = useState(colleges[0].courses[0].code);
  const [selectedSemNumber, setSelectedSemNumber] = useState(colleges[0].courses[0].semesters[0].sem);
  const [selectedSubject, setSelectedSubject] = useState(colleges[0].courses[0].semesters[0].subjects[0] || 'All');

  const currentCollege = colleges.find((c) => c.id === selectedCollegeId) || colleges[0];
  const currentCourse = currentCollege.courses.find((c) => c.code === selectedCourseCode) || currentCollege.courses[0];
  const currentSem = currentCourse.semesters.find((s) => s.sem === selectedSemNumber) || currentCourse.semesters[0];

  // Filter listings matching this campus hierarchy
  const collegeListings = listings.filter((item) => {
    const matchCollege = item.college.toLowerCase().includes(currentCollege.name.toLowerCase()) || currentCollege.name.toLowerCase().includes(item.college.toLowerCase());
    return matchCollege;
  });

  return (
    <div style={{ padding: '1.5rem', maxWidth: '1450px', margin: '0 auto' }}>
      
      {/* Top Banner */}
      <div className="glass-panel" style={{ padding: '1.5rem 2rem', marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(18, 24, 38, 0.95) 0%, rgba(99, 102, 241, 0.4) 100%)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.2rem' }}>
            <span className="badge badge-indigo">🎒 School & 🎓 College Campus Hub</span>
            <span className="badge badge-emerald">Campus Peer-to-Peer</span>
          </div>
          <h2 style={{ fontSize: '1.8rem', color: 'white' }}>Academic Institution Explorer</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Select your school or college, grade/branch, and subject to find used books and notes uploaded by classmates!
          </p>
        </div>

        <button className="btn-emerald" onClick={onOpenSellModal}>
          <PlusCircle size={16} /> Share Material to Campus
        </button>
      </div>

      {/* Main Hierarchy Explorer Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: '1.5rem' }}>
        
        {/* Left Column: Interactive Tree Browser */}
        <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Step 1: Select Institution */}
          <div>
            <label style={{ fontSize: '0.78rem', color: '#818CF8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>
              1. Select School or College
            </label>
            <select
              value={selectedCollegeId}
              onChange={(e) => {
                const cId = e.target.value;
                setSelectedCollegeId(cId);
                const col = colleges.find((c) => c.id === cId);
                if (col && col.courses[0]) {
                  setSelectedCourseCode(col.courses[0].code);
                  if (col.courses[0].semesters[0]) {
                    setSelectedSemNumber(col.courses[0].semesters[0].sem);
                    setSelectedSubject(col.courses[0].semesters[0].subjects[0] || 'All');
                  }
                }
              }}
              style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.55rem 0.75rem', color: 'white', fontSize: '0.85rem', outline: 'none' }}
            >
              <optgroup label="🎒 Schools (Class 9-12)">
                {colleges.filter(c => c.type === 'school').map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </optgroup>
              <optgroup label="🎓 Colleges & Universities">
                {colleges.filter(c => c.type === 'college').map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* Step 2: Select Course / Grade */}
          <div>
            <label style={{ fontSize: '0.78rem', color: '#818CF8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>
              2. Select Course / Grade
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {currentCollege.courses.map((crs) => (
                <button
                  key={crs.code}
                  onClick={() => {
                    setSelectedCourseCode(crs.code);
                    if (crs.semesters[0]) {
                      setSelectedSemNumber(crs.semesters[0].sem);
                      setSelectedSubject(crs.semesters[0].subjects[0] || 'All');
                    }
                  }}
                  style={{
                    background: selectedCourseCode === crs.code ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                    border: selectedCourseCode === crs.code ? '1px solid #6366F1' : '1px solid var(--border-light)',
                    color: selectedCourseCode === crs.code ? '#A78BFA' : 'var(--text-secondary)',
                    padding: '0.5rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.82rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    justify: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span>{crs.name}</span>
                  {selectedCourseCode === crs.code && <ChevronRight size={14} color="#A78BFA" />}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Select Stream / Semester */}
          <div>
            <label style={{ fontSize: '0.78rem', color: '#818CF8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>
              3. Select Stream / Semester
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.4rem' }}>
              {currentCourse.semesters.map((semObj) => (
                <button
                  key={semObj.sem}
                  onClick={() => {
                    setSelectedSemNumber(semObj.sem);
                    setSelectedSubject(semObj.subjects[0] || 'All');
                  }}
                  style={{
                    background: selectedSemNumber === semObj.sem ? 'var(--gradient-primary)' : 'rgba(255, 255, 255, 0.04)',
                    border: 'none',
                    color: 'white',
                    padding: '0.45rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.78rem',
                    fontWeight: selectedSemNumber === semObj.sem ? 700 : 500,
                    cursor: 'pointer',
                    textOverflow: 'ellipsis',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {typeof semObj.sem === 'string' ? semObj.sem.toUpperCase() : `Sem ${semObj.sem}`}
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Subject Folders */}
          <div>
            <label style={{ fontSize: '0.78rem', color: '#818CF8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: '0.5rem' }}>
              4. Subject Folders
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {currentSem.subjects.map((subj) => {
                const isSubjActive = selectedSubject === subj;
                return (
                  <button
                    key={subj}
                    onClick={() => setSelectedSubject(subj)}
                    style={{
                      background: isSubjActive ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                      border: isSubjActive ? '1px solid #10B981' : '1px solid var(--border-light)',
                      color: isSubjActive ? '#34D399' : 'var(--text-secondary)',
                      padding: '0.5rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.82rem',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    {isSubjActive ? <FolderOpen size={16} color="#34D399" /> : <Folder size={16} color="var(--text-muted)" />}
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{subj}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Matched Campus Listings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Breadcrumb Path Banner */}
          <div className="glass-panel" style={{ padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '0.9rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
              {currentCollege.type === 'school' ? <School color="#10B981" size={18} /> : <GraduationCap color="#6366F1" size={18} />}
              <span style={{ fontWeight: 700 }}>{currentCollege.name}</span>
              <span style={{ color: 'var(--text-muted)' }}>/</span>
              <span>{currentCourse.name}</span>
              <span style={{ color: 'var(--text-muted)' }}>/</span>
              <span style={{ color: '#818CF8' }}>{typeof selectedSemNumber === 'string' ? selectedSemNumber.toUpperCase() : `Semester ${selectedSemNumber}`}</span>
              <span style={{ color: 'var(--text-muted)' }}>/</span>
              <span style={{ color: '#34D399', fontWeight: 600 }}>{selectedSubject}</span>
            </div>
            <span className="badge badge-emerald">{collegeListings.length} Campus Listings</span>
          </div>

          {/* List of Matched Items */}
          {collegeListings.length === 0 ? (
            <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
              <BookOpen size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ color: 'white' }}>No study materials listed for this exact subject yet</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
                Be the first student to upload your handwritten notes or sell your used textbook for <b>{selectedSubject}</b>!
              </p>
              <button className="btn-emerald" onClick={onOpenSellModal}>
                <PlusCircle size={16} /> Upload Notes for {selectedSubject}
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {collegeListings.map((item) => (
                <div 
                  key={item.id}
                  className="glass-panel animate-fade-in"
                  style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                    <img src={item.images[0]} alt={item.title} style={{ width: '70px', height: '70px', borderRadius: '8px', objectFit: 'cover', border: '1px solid var(--border-light)' }} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                        {item.level === 'school' ? (
                          <span className="badge badge-emerald">🎒 School</span>
                        ) : (
                          <span className="badge badge-indigo">🎓 College</span>
                        )}
                        {item.isFree ? (
                          <span className="badge badge-emerald">FREE</span>
                        ) : (
                          <span className="badge badge-indigo">₹{item.sellingPrice}</span>
                        )}
                        <span style={{ fontSize: '0.78rem', color: '#818CF8', fontWeight: 600 }}>{item.subject}</span>
                      </div>
                      <h4 style={{ fontSize: '1.05rem', color: 'white', marginBottom: '0.2rem' }}>{item.title}</h4>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        Uploaded by {item.seller.name} • {item.college} ({item.seller.rating} ★)
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn-primary" onClick={() => onOpenReader(item)} style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}>
                      <Eye size={14} /> Read Online
                    </button>
                    <button className="btn-emerald" onClick={() => onOpenPrintService(item)} style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}>
                      <Printer size={14} /> Print Copy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
