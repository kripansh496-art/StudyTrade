import React, { useState } from 'react';
import { 
  Sparkles, 
  FileText, 
  HelpCircle, 
  BookOpen, 
  MessageSquare, 
  Zap, 
  Copy, 
  Check, 
  Search, 
  Send, 
  BrainCircuit, 
  Download 
} from 'lucide-react';

export default function AIProcessingView({ selectedDoc, scannedDocs }) {
  const [activeSubTab, setActiveSubTab] = useState('summary'); // 'summary', 'questions', 'explain', 'rag-chat', 'revision'
  const [copied, setCopied] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: 'Hello! I have loaded your notes on DBMS & Relational Algebra. What topic would you like me to explain or quiz you on?' }
  ]);
  const [userChatInput, setUserChatInput] = useState('');
  const [activeQuestionShowIdx, setActiveQuestionShowIdx] = useState(null);

  const doc = selectedDoc || (scannedDocs && scannedDocs[0]) || {
    title: 'DBMS Complete Unit 1–5 Handwritten Master Notes',
    subject: 'Database Management Systems',
    pageCount: 87,
    sampleContent: 'ER Modeling, Relational Algebra, B+ Trees, 1NF to 5NF Normalization, Transaction Concurrency'
  };

  const handleCopyText = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!userChatInput.trim()) return;

    const newMsg = { sender: 'user', text: userChatInput };
    setChatMessages((prev) => [...prev, newMsg]);
    const promptText = userChatInput.toLowerCase();
    setUserChatInput('');

    // Generate intelligent contextual response
    setTimeout(() => {
      let aiResponseText = '';
      if (promptText.includes('normalization') || promptText.includes('1nf') || promptText.includes('3nf')) {
        aiResponseText = `Based on page 24 of your notes: Normalization is the process of organizing relational database tables to reduce redundancy. 
• 1NF: Atomic values only.
• 2NF: No partial dependencies.
• 3NF: No transitive dependencies (If A → B and B → C, then A → C is eliminated).
• BCNF: Strict 3NF where every determinant must be a super key.`;
      } else if (promptText.includes('er') || promptText.includes('entity')) {
        aiResponseText = `According to Unit 1 (Page 4): ER Modeling represents data using Entities (Rectangles), Attributes (Ellipses), Relationships (Diamonds), and Weak Entities (Double Rectangles).`;
      } else if (promptText.includes('exam') || promptText.includes('important')) {
        aiResponseText = `Top 3 Exam Questions derived from your notes:
1. Explain 3NF vs BCNF with a suitable functional dependency example (10 Marks).
2. Differentiate between Theta Join and Natural Join in Relational Algebra (5 Marks).
3. Write SQL query for 2nd highest salary using Subquery (5 Marks).`;
      } else {
        aiResponseText = `According to your "${doc.title}" notes: "${userChatInput}" is covered in Section 3. Key concept: Ensure data integrity via ACID properties (Atomicity, Consistency, Isolation, Durability).`;
      }

      setChatMessages((prev) => [...prev, { sender: 'ai', text: aiResponseText }]);
    }, 600);
  };

  const sampleQuestions = [
    {
      q: 'Q1. What is the difference between 3NF and BCNF in database normalization?',
      type: 'Theory (10 Marks)',
      a: '3NF allows A → B if B is a prime attribute even if A is not a super key. BCNF strictly requires A to be a super key for EVERY functional dependency A → B. Therefore, every BCNF table is in 3NF, but not all 3NF tables are in BCNF.'
    },
    {
      q: 'Q2. Which relational algebra operator selects tuples that satisfy a given predicate?',
      type: 'MCQ (2 Marks)',
      options: ['A) Projection (π)', 'B) Selection (σ)', 'C) Cartesian Product (×)', 'D) Join (⋈)'],
      a: 'Correct Answer: B) Selection (σ). Selection filters rows/tuples based on a condition.'
    },
    {
      q: 'Q3. Explain ACID properties in Database Transaction Management.',
      type: 'Theory (8 Marks)',
      a: '• Atomicity: All or nothing execution.\n• Consistency: Database remains in valid state before & after transaction.\n• Isolation: Concurrent transactions do not interfere.\n• Durability: Saved updates persist even after system crash.'
    }
  ];

  return (
    <div style={{ padding: '1.5rem', maxWidth: '1400px', margin: '0 auto' }}>
      
      {/* Header Banner */}
      <div className="glass-panel" style={{ padding: '1.5rem 2rem', marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(18, 24, 38, 0.95) 0%, rgba(88, 28, 135, 0.4) 100%)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.2rem' }}>
            <span className="badge badge-purple">🧠 AI Study Engine 2.0</span>
            <span className="badge badge-indigo">Grounded on Note Context</span>
          </div>
          <h2 style={{ fontSize: '1.8rem', color: 'white' }}>AI Processing & Study Assistant</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Loaded Document: <b style={{ color: 'white' }}>{doc.title}</b> ({doc.pageCount || 45} Pages)
          </p>
        </div>

        <button onClick={() => handleCopyText("StudyTrade AI Note Summary & Questions")} className="btn-outline" style={{ color: '#A78BFA', borderColor: 'rgba(139, 92, 246, 0.4)' }}>
          {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Copied to Clipboard' : 'Copy All AI Notes'}
        </button>
      </div>

      {/* Sub-Tabs Navigation */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', overflowX: 'auto', background: 'rgba(255,255,255,0.03)', padding: '0.3rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
        {[
          { id: 'summary', label: '📝 Executive Summary', icon: FileText },
          { id: 'questions', label: '❓ Exam Question Generator', icon: HelpCircle },
          { id: 'rag-chat', label: '💬 Ask My Notes (RAG Chat)', icon: MessageSquare },
          { id: 'explain', label: '💡 Topic Explainer (ELI5)', icon: BrainCircuit },
          { id: 'revision', label: '⚡ Revision Cheat-sheet', icon: Zap }
        ].map((tab) => {
          const Icon = tab.icon;
          const isSel = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              style={{
                background: isSel ? 'var(--gradient-primary)' : 'transparent',
                color: isSel ? 'white' : 'var(--text-secondary)',
                border: 'none',
                borderRadius: 'var(--radius-sm)',
                padding: '0.6rem 1.1rem',
                fontWeight: isSel ? 600 : 500,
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

      {/* Tab 1: Executive Summary */}
      {activeSubTab === 'summary' && (
        <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.3rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText color="#6366F1" size={22} /> Executive Summary & Key Takeaways
            </h3>
            <span className="badge badge-emerald">AI Verified</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            
            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
              <h4 style={{ color: '#818CF8', marginBottom: '0.75rem', fontSize: '1rem' }}>📌 1. Core Module Overview</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                This set of notes systematically covers the fundamentals of relational database design, query optimization, normalization forms, and transaction processing algorithms. Designed specifically for university semester examinations.
              </p>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
              <h4 style={{ color: '#34D399', marginBottom: '0.75rem', fontSize: '1rem' }}>🔑 2. Crucial Definitions & Concepts</h4>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.8', paddingLeft: '1.2rem' }}>
                <li><b>Functional Dependency (FD):</b> Relationship between attributes where X uniquely determines Y (X → Y).</li>
                <li><b>Super Key:</b> Set of attributes that uniquely identifies a row in a relation.</li>
                <li><b>Foreign Key:</b> Attribute referencing Primary Key of another table to maintain referential integrity.</li>
              </ul>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)' }}>
              <h4 style={{ color: '#FBBF24', marginBottom: '0.75rem', fontSize: '1rem' }}>⚡ 3. Formulas & Relational Algebra</h4>
              <ul style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.8', paddingLeft: '1.2rem' }}>
                <li><b>Selection:</b> σ<sub>condition</sub>(Relation)</li>
                <li><b>Projection:</b> π<sub>columns</sub>(Relation)</li>
                <li><b>Natural Join:</b> R ⋈ S</li>
                <li><b>Division Operator:</b> R ÷ S (Finds tuples associated with ALL values in S).</li>
              </ul>
            </div>

          </div>
        </div>
      )}

      {/* Tab 2: Exam Question Generator */}
      {activeSubTab === 'questions' && (
        <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.3rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HelpCircle color="#F59E0B" size={22} /> Generated Exam Practice Questions
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                AI extracted 20 high-probability exam questions from your notes. Click any question to reveal model answer!
              </p>
            </div>
            <button className="btn-emerald" onClick={() => handleCopyText(JSON.stringify(sampleQuestions, null, 2))}>
              <Download size={15} /> Export Question Bank
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {sampleQuestions.map((item, idx) => {
              const isShowing = activeQuestionShowIdx === idx;
              return (
                <div 
                  key={idx}
                  style={{ 
                    background: 'rgba(255, 255, 255, 0.03)', 
                    border: '1px solid var(--border-light)', 
                    borderRadius: 'var(--radius-md)', 
                    padding: '1.25rem' 
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h4 style={{ color: 'white', fontSize: '1rem', fontWeight: 600 }}>{item.q}</h4>
                    <span className="badge badge-amber">{item.type}</span>
                  </div>

                  {item.options && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', margin: '0.75rem 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      {item.options.map((opt, i) => (
                        <div key={i} style={{ background: 'rgba(0,0,0,0.2)', padding: '0.4rem 0.75rem', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
                          {opt}
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => setActiveQuestionShowIdx(isShowing ? null : idx)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#6366F1',
                      cursor: 'pointer',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      marginTop: '0.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    {isShowing ? '🙈 Hide Solution' : '👁️ Reveal Model Answer'}
                  </button>

                  {isShowing && (
                    <div style={{ marginTop: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1rem', borderRadius: 'var(--radius-sm)', color: '#34D399', fontSize: '0.88rem', whiteSpace: 'pre-line' }}>
                      <b>Model Answer / Explanation:</b><br />
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: RAG Chat Assistant */}
      {activeSubTab === 'rag-chat' && (
        <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '520px' }}>
          
          <div style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MessageSquare color="#8B5CF6" size={20} /> Ask My Notes Chat (Grounded Q&A)
            </h3>
            <span className="badge badge-purple">RAG Mode Active</span>
          </div>

          {/* Chat Messages Log */}
          <div style={{ flex: '1', overflowY: 'auto', padding: '1rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {chatMessages.map((msg, i) => (
              <div 
                key={i}
                style={{ 
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%',
                  background: msg.sender === 'user' ? 'var(--gradient-primary)' : 'rgba(255, 255, 255, 0.05)',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--border-light)',
                  color: 'white',
                  padding: '0.85rem 1.1rem',
                  borderRadius: '16px',
                  borderBottomRightRadius: msg.sender === 'user' ? '2px' : '16px',
                  borderBottomLeftRadius: msg.sender === 'ai' ? '2px' : '16px',
                  fontSize: '0.9rem',
                  whiteSpace: 'pre-line',
                  lineHeight: '1.5'
                }}
              >
                <div style={{ fontSize: '0.72rem', opacity: 0.7, marginBottom: '0.25rem', fontWeight: 600 }}>
                  {msg.sender === 'user' ? 'You' : 'StudyTrade AI'}
                </div>
                {msg.text}
              </div>
            ))}
          </div>

          {/* Chat Input Form */}
          <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '0.75rem', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
            <input
              type="text"
              placeholder="Ask anything about these notes (e.g. 'What is 3NF?', 'Give me a summary of Unit 2')..."
              value={userChatInput}
              onChange={(e) => setUserChatInput(e.target.value)}
              style={{
                flex: '1',
                background: 'rgba(15, 22, 36, 0.9)',
                border: '1px solid var(--border-light)',
                borderRadius: '9999px',
                padding: '0.65rem 1.25rem',
                color: 'white',
                fontSize: '0.88rem',
                outline: 'none'
              }}
            />
            <button className="btn-primary" type="submit" style={{ borderRadius: '9999px', padding: '0.65rem 1.25rem' }}>
              <Send size={16} /> Ask
            </button>
          </form>

        </div>
      )}

      {/* Tab 4: Topic Explainer */}
      {activeSubTab === 'explain' && (
        <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.3rem', color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BrainCircuit color="#10B981" size={22} /> Simplifier & Concept Explainer
          </h3>
          
          <div style={{ background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
            <h4 style={{ color: '#34D399', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
              💡 Concept: DBMS Normalization (Explained like you're 5)
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.7' }}>
              Imagine you have a messy toy box containing blocks, cars, and dolls all mixed together. If you want a specific car, you have to dig through everything! Normalization is simply sorting your toys into separate boxes (Tables) with neat labels (Keys) so you never duplicate a toy or spend 10 minutes looking for it!
            </p>
          </div>

          <div style={{ background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.3)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
            <h4 style={{ color: '#818CF8', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
              ⚙️ Engineering Level Breakdown: Relational Algebra Join Operators
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.7' }}>
              A Join merges tuples from relation R and S based on a join condition θ. 
              Mathematically: R ⋈<sub>θ</sub> S = σ<sub>θ</sub>(R × S).
              If θ is equality (=) on attributes with identical names, it becomes a <b>Natural Join</b> (⋈) which automatically eliminates duplicate join attributes.
            </p>
          </div>
        </div>
      )}

      {/* Tab 5: Revision Cheat-sheet */}
      {activeSubTab === 'revision' && (
        <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
          <h3 style={{ fontSize: '1.3rem', color: 'white', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Zap color="#F59E0B" size={22} /> Last-Minute Revision Cheat-sheet
          </h3>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'white', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ background: 'rgba(255, 255, 255, 0.05)', borderBottom: '1px solid var(--border-light)', textAlign: 'left' }}>
                  <th style={{ padding: '0.85rem' }}>Topic</th>
                  <th style={{ padding: '0.85rem' }}>Definition</th>
                  <th style={{ padding: '0.85rem' }}>Formula / Rule</th>
                  <th style={{ padding: '0.85rem' }}>Exam Trap ⚠️</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '0.85rem', fontWeight: 600, color: '#818CF8' }}>1NF</td>
                  <td style={{ padding: '0.85rem', color: 'var(--text-secondary)' }}>Atomic attribute values</td>
                  <td style={{ padding: '0.85rem', color: '#34D399' }}>No multi-valued attributes</td>
                  <td style={{ padding: '0.85rem', color: '#FB7185' }}>Don't confuse comma-separated strings with atomic values!</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '0.85rem', fontWeight: 600, color: '#818CF8' }}>2NF</td>
                  <td style={{ padding: '0.85rem', color: 'var(--text-secondary)' }}>1NF + Full functional dependency</td>
                  <td style={{ padding: '0.85rem', color: '#34D399' }}>No Partial Dependency</td>
                  <td style={{ padding: '0.85rem', color: '#FB7185' }}>Only applies if Candidate Key is composite!</td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '0.85rem', fontWeight: 600, color: '#818CF8' }}>3NF</td>
                  <td style={{ padding: '0.85rem', color: 'var(--text-secondary)' }}>2NF + No transitive dependency</td>
                  <td style={{ padding: '0.85rem', color: '#34D399' }}>X → Y (X superkey OR Y prime)</td>
                  <td style={{ padding: '0.85rem', color: '#FB7185' }}>Check if Y is prime attribute!</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
