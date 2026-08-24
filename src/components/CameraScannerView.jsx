import React, { useState, useRef, useEffect } from 'react';
import { 
  Camera, 
  Sparkles, 
  FileText, 
  Download, 
  Trash2, 
  Plus, 
  RotateCw, 
  Crop, 
  Sliders, 
  CheckCircle, 
  Printer, 
  ArrowUp, 
  ArrowDown, 
  Video, 
  VideoOff, 
  Image as ImageIcon 
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import confetti from 'canvas-confetti';

export default function CameraScannerView({ onSaveDocument, onOpenAiTools, onOpenPrintService }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [streamActive, setStreamActive] = useState(false);
  const [cameraError, setCameraError] = useState(null);
  const [capturedPages, setCapturedPages] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('magic-clean'); // 'original', 'magic-clean', 'bw', 'high-contrast'
  const [docTitle, setDocTitle] = useState('Data Structures Unit 1 Notes');
  const [subjectName, setSubjectName] = useState('Data Structures');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfSuccess, setPdfSuccess] = useState(false);

  // Initialize camera stream
  const startCamera = async () => {
    try {
      setCameraError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setStreamActive(true);
    } catch (err) {
      console.warn("Camera access failed or unavailable:", err);
      setCameraError("Webcam access unavailable or permission denied. You can use simulated sample scans below!");
      setStreamActive(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setStreamActive(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  // Snap frame from video
  const snapPage = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);

    const newPage = {
      id: Date.now(),
      dataUrl,
      filter: selectedFilter,
      pageNo: capturedPages.length + 1
    };

    setCapturedPages((prev) => [...prev, newPage]);
    confetti({ particleCount: 20, spread: 40, origin: { y: 0.8 } });
  };

  // Add sample pages fallback
  const addSamplePages = () => {
    const sampleImages = [
      'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1584697964400-2ae6b28a2085?w=800&auto=format&fit=crop&q=80'
    ];

    const samples = sampleImages.map((url, idx) => ({
      id: Date.now() + idx,
      dataUrl: url,
      filter: 'magic-clean',
      pageNo: capturedPages.length + idx + 1
    }));

    setCapturedPages((prev) => [...prev, ...samples]);
  };

  const removePage = (id) => {
    setCapturedPages((prev) => prev.filter((p) => p.id !== id));
  };

  const movePage = (index, direction) => {
    const newPages = [...capturedPages];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= newPages.length) return;
    const temp = newPages[index];
    newPages[index] = newPages[targetIndex];
    newPages[targetIndex] = temp;
    setCapturedPages(newPages);
  };

  // Export PDF using jsPDF
  const generatePdfDocument = () => {
    if (capturedPages.length === 0) return;
    setIsGeneratingPdf(true);

    try {
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      capturedPages.forEach((page, idx) => {
        if (idx > 0) pdf.addPage();

        // Title header on top of each page
        pdf.setFontSize(10);
        pdf.setTextColor(100);
        pdf.text(`${docTitle} — Page ${idx + 1} of ${capturedPages.length}`, 10, 8);
        pdf.setDrawColor(200);
        pdf.line(10, 10, 200, 10);

        // Draw page image canvas simulation
        pdf.addImage(page.dataUrl, 'JPEG', 10, 15, 190, 260);
      });

      pdf.save(`${docTitle.replace(/\s+/g, '_')}_StudyTrade.pdf`);

      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      setPdfSuccess(true);
      setTimeout(() => setPdfSuccess(false), 4000);

      // Save to parent user state
      if (onSaveDocument) {
        onSaveDocument({
          id: `scan-${Date.now()}`,
          title: docTitle,
          date: new Date().toISOString().split('T')[0],
          pageCount: capturedPages.length,
          thumbnail: capturedPages[0].dataUrl,
          aiProcessed: false,
          summaryText: `Scanned multi-page document (${capturedPages.length} pages) for ${subjectName}.`
        });
      }
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div style={{ padding: '1.5rem', maxWidth: '1400px', margin: '0 auto' }}>
      
      {/* Header Bar */}
      <div className="glass-panel" style={{ padding: '1.5rem 2rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.2rem' }}>
            <span className="badge badge-indigo">📷 Camera to PDF Scanner</span>
            <span className="badge badge-emerald">Auto Edge & OCR Enhancement</span>
          </div>
          <h2 style={{ fontSize: '1.8rem', color: 'white' }}>Scan Handwritten Notes with Camera</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
            Snap pages sequentially &rarr; Apply Document Cleanup Filters &rarr; Convert into Searchable PDF & Process with AI!
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {!streamActive ? (
            <button className="btn-primary" onClick={startCamera}>
              <Video size={18} /> Open Live WebCam
            </button>
          ) : (
            <button className="btn-outline" onClick={stopCamera} style={{ color: '#FB7185', borderColor: 'rgba(244,63,94,0.4)' }}>
              <VideoOff size={18} /> Close Camera
            </button>
          )}

          <button className="btn-outline" onClick={addSamplePages}>
            <ImageIcon size={18} /> Load Sample Note Pages
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        
        {/* Left Column: Camera Viewfinder / Capture Box */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Camera color="#6366F1" size={20} /> Camera Viewfinder
            </h3>
            <span className="badge badge-purple">
              {streamActive ? '🔴 LIVE STREAM' : '⏸ IDLE'}
            </span>
          </div>

          {/* Video Stream Container */}
          <div style={{ 
            width: '100%', 
            height: '380px', 
            background: '#090D16', 
            borderRadius: 'var(--radius-md)', 
            position: 'relative', 
            overflow: 'hidden', 
            border: '2px dashed var(--border-accent)',
            display: 'flex',
            alignItems: 'center',
            justify: 'center'
          }}>
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: streamActive ? 'block' : 'none' }} 
            />

            {/* Document Frame Guide Overlay */}
            {streamActive && (
              <div style={{ position: 'absolute', top: '20px', left: '20px', right: '20px', bottom: '20px', border: '2px solid rgba(16, 185, 129, 0.6)', borderRadius: '12px', pointerEvents: 'none' }}>
                <div className="scanner-overlay-line" />
                <div style={{ position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(0,0,0,0.7)', padding: '0.2rem 0.6rem', borderRadius: '9999px', fontSize: '0.7rem', color: '#34D399' }}>
                  Align Document inside Green Frame
                </div>
              </div>
            )}

            {!streamActive && (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                <Camera size={48} style={{ marginBottom: '0.75rem', opacity: 0.5 }} />
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  Click <b>"Open Live WebCam"</b> or <b>"Load Sample Note Pages"</b> to begin scanning.
                </p>
                {cameraError && (
                  <p style={{ fontSize: '0.8rem', color: '#FBBF24', marginTop: '0.5rem' }}>
                    {cameraError}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Hidden Canvas for Frame Capture */}
          <canvas ref={canvasRef} style={{ display: 'none' }} />

          {/* Snap Button & Filter Bar */}
          {streamActive && (
            <div style={{ width: '100%', marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              {/* Document Enhancer Filter Presets */}
              <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                {[
                  { id: 'magic-clean', label: '✨ Magic Clean (B&W)' },
                  { id: 'high-contrast', label: '🌓 High Contrast' },
                  { id: 'original', label: '📷 Original Photo' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSelectedFilter(f.id)}
                    style={{
                      background: selectedFilter === f.id ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                      border: selectedFilter === f.id ? '1px solid #6366F1' : '1px solid var(--border-light)',
                      color: selectedFilter === f.id ? '#A78BFA' : 'var(--text-secondary)',
                      padding: '0.3rem 0.6rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      cursor: 'pointer'
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Big Snap Button */}
              <button 
                className="btn-emerald" 
                onClick={snapPage}
                style={{ width: '100%', justifyContent: 'center', padding: '0.8rem', fontSize: '1rem', boxShadow: '0 4px 20px rgba(16, 185, 129, 0.4)' }}
              >
                <Camera size={20} /> Snap Page #{capturedPages.length + 1}
              </button>
            </div>
          )}

        </div>

        {/* Right Column: Scanned Pages Stack & PDF Exporter */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText color="#10B981" size={20} /> Scanned Pages Stack ({capturedPages.length})
              </h3>
              {capturedPages.length > 0 && (
                <button 
                  onClick={() => setCapturedPages([])}
                  style={{ background: 'none', border: 'none', color: '#FB7185', cursor: 'pointer', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  <Trash2 size={14} /> Clear All
                </button>
              )}
            </div>

            {/* Document Details Inputs */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>Document Title</label>
                <input 
                  type="text" 
                  value={docTitle} 
                  onChange={(e) => setDocTitle(e.target.value)} 
                  style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.45rem 0.75rem', color: 'white', fontSize: '0.82rem', outline: 'none' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.3rem' }}>Subject Code / Name</label>
                <input 
                  type="text" 
                  value={subjectName} 
                  onChange={(e) => setSubjectName(e.target.value)} 
                  style={{ width: '100%', background: 'rgba(15, 22, 36, 0.9)', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.45rem 0.75rem', color: 'white', fontSize: '0.82rem', outline: 'none' }}
                />
              </div>
            </div>

            {/* Page Thumbnails List */}
            {capturedPages.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 1.5rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-light)' }}>
                <FileText size={36} color="var(--text-muted)" style={{ marginBottom: '0.75rem' }} />
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  No pages captured yet. Snap pages using the camera or load sample pages to generate a PDF!
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '280px', overflowY: 'auto', paddingRight: '0.4rem' }}>
                {capturedPages.map((page, index) => (
                  <div 
                    key={page.id} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justify: 'space-between', 
                      background: 'rgba(255, 255, 255, 0.04)', 
                      border: '1px solid var(--border-light)', 
                      padding: '0.5rem 0.75rem', 
                      borderRadius: 'var(--radius-sm)' 
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontWeight: 700, color: '#818CF8', fontSize: '0.85rem' }}>#{index + 1}</span>
                      <img src={page.dataUrl} alt={`Page ${index + 1}`} style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--border-light)' }} />
                      <div>
                        <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'white' }}>Page {index + 1}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Filter: {page.filter}</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <button onClick={() => movePage(index, -1)} disabled={index === 0} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: index === 0 ? 'not-allowed' : 'pointer' }}>
                        <ArrowUp size={15} />
                      </button>
                      <button onClick={() => movePage(index, 1)} disabled={index === capturedPages.length - 1} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: index === capturedPages.length - 1 ? 'not-allowed' : 'pointer' }}>
                        <ArrowDown size={15} />
                      </button>
                      <button onClick={() => removePage(page.id)} style={{ background: 'none', border: 'none', color: '#FB7185', cursor: 'pointer', marginLeft: '0.3rem' }}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Export Footer */}
          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1.25rem', marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            
            {pdfSuccess && (
              <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.4)', padding: '0.6rem', borderRadius: 'var(--radius-sm)', color: '#34D399', fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={16} /> PDF Exported & Saved to your StudyTrade account!
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <button 
                className="btn-primary"
                onClick={generatePdfDocument}
                disabled={capturedPages.length === 0 || isGeneratingPdf}
                style={{ opacity: capturedPages.length === 0 ? 0.5 : 1, justifyContent: 'center', fontSize: '0.85rem' }}
              >
                <Download size={16} /> {isGeneratingPdf ? 'Generating PDF...' : 'Generate PDF Document'}
              </button>

              <button 
                className="btn-emerald"
                onClick={() => {
                  generatePdfDocument();
                  onOpenAiTools({
                    title: docTitle,
                    subject: subjectName,
                    pageCount: capturedPages.length,
                    sampleContent: `Scanned Notes Content: ${docTitle} containing ${capturedPages.length} handwritten pages on ${subjectName}.`
                  });
                }}
                disabled={capturedPages.length === 0}
                style={{ opacity: capturedPages.length === 0 ? 0.5 : 1, justifyContent: 'center', fontSize: '0.85rem' }}
              >
                <Sparkles size={16} /> Process with AI Assistant
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
