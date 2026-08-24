import React, { useState } from 'react';
import Navbar from './components/Navbar';
import MarketplaceView from './components/MarketplaceView';
import QuestionPapersView from './components/QuestionPapersView';
import CameraScannerView from './components/CameraScannerView';
import AIProcessingView from './components/AIProcessingView';
import DigitalReaderView from './components/DigitalReaderView';
import PrintServiceView from './components/PrintServiceView';
import CollegeHubView from './components/CollegeHubView';
import StudentDashboardView from './components/StudentDashboardView';
import SellUploadModal from './components/SellUploadModal';
import CopyrightModal from './components/CopyrightModal';
import CollegePickerModal from './components/CollegePickerModal';

import { COLLEGES_DATA, INITIAL_LISTINGS, INITIAL_USER, PRINT_PRICING } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('marketplace'); // 'marketplace', 'question-papers', 'scanner', 'ai-assistant', 'print-service', 'college-hub', 'dashboard', 'reader'

  const [colleges] = useState(COLLEGES_DATA);
  const [selectedCollege, setSelectedCollege] = useState(COLLEGES_DATA[0]);
  const [listings, setListings] = useState(INITIAL_LISTINGS);
  const [user, setUser] = useState(INITIAL_USER);
  const [searchQuery, setSearchQuery] = useState('');

  // Selected document context states
  const [activeDocForReader, setActiveDocForReader] = useState(null);
  const [activeDocForPrint, setActiveDocForPrint] = useState(null);
  const [activeDocForAi, setActiveDocForAi] = useState(null);

  // Modal open states
  const [showSellModal, setShowSellModal] = useState(false);
  const [showCopyrightModal, setShowCopyrightModal] = useState(false);
  const [showCollegeModal, setShowCollegeModal] = useState(false);

  // Handlers to trigger cross-component transitions
  const handleOpenReader = (item) => {
    setActiveDocForReader(item);
    setActiveTab('reader');
  };

  const handleOpenPrintService = (item) => {
    setActiveDocForPrint(item || listings[0]);
    setActiveTab('print-service');
  };

  const handleOpenAiTools = (item) => {
    setActiveDocForAi(item || listings[1]);
    setActiveTab('ai-assistant');
  };

  const handleAddListing = (newListing) => {
    setListings((prev) => [newListing, ...prev]);
    // update user stats
    setUser((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        notesShared: prev.stats.notesShared + 1
      }
    }));
  };

  const handleSaveScannedDocument = (newScanDoc) => {
    setUser((prev) => ({
      ...prev,
      scannedDocs: [newScanDoc, ...prev.scannedDocs],
      stats: {
        ...prev.stats,
        scannedDocs: prev.stats.scannedDocs + 1,
        pagesSaved: prev.stats.pagesSaved + newScanDoc.pageCount
      }
    }));
  };

  const handleOrderCreated = (newOrder) => {
    setUser((prev) => ({
      ...prev,
      printOrders: [newOrder, ...prev.printOrders]
    }));
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-main)' }}>
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCollege={selectedCollege}
        onOpenCollegeModal={() => setShowCollegeModal(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenSellModal={() => setShowSellModal(true)}
        onOpenCopyrightModal={() => setShowCopyrightModal(true)}
        user={user}
      />

      {/* Viewport Router */}
      <main style={{ flex: '1', paddingBottom: '3rem' }}>
        
        {activeTab === 'marketplace' && (
          <MarketplaceView
            listings={listings}
            searchQuery={searchQuery}
            selectedCollege={selectedCollege}
            onOpenReader={handleOpenReader}
            onOpenPrintService={handleOpenPrintService}
            onOpenAiTools={handleOpenAiTools}
            onOpenSellModal={() => setShowSellModal(true)}
          />
        )}

        {activeTab === 'question-papers' && (
          <QuestionPapersView
            listings={listings}
            selectedCollege={selectedCollege}
            onOpenReader={handleOpenReader}
            onOpenPrintService={handleOpenPrintService}
            onOpenSellModal={() => setShowSellModal(true)}
          />
        )}

        {activeTab === 'scanner' && (
          <CameraScannerView
            onSaveDocument={handleSaveScannedDocument}
            onOpenAiTools={handleOpenAiTools}
            onOpenPrintService={handleOpenPrintService}
          />
        )}

        {activeTab === 'ai-assistant' && (
          <AIProcessingView
            selectedDoc={activeDocForAi}
            scannedDocs={user.scannedDocs}
          />
        )}

        {activeTab === 'reader' && (
          <DigitalReaderView
            item={activeDocForReader}
            onBack={() => setActiveTab('marketplace')}
            onOpenPrintService={handleOpenPrintService}
            onOpenAiTools={handleOpenAiTools}
          />
        )}

        {activeTab === 'print-service' && (
          <PrintServiceView
            documentToPrint={activeDocForPrint}
            onOrderCreated={handleOrderCreated}
            PRINT_PRICING={PRINT_PRICING}
          />
        )}

        {activeTab === 'college-hub' && (
          <CollegeHubView
            colleges={colleges}
            listings={listings}
            onOpenReader={handleOpenReader}
            onOpenPrintService={handleOpenPrintService}
            onOpenSellModal={() => setShowSellModal(true)}
          />
        )}

        {activeTab === 'dashboard' && (
          <StudentDashboardView
            user={user}
            userListings={listings.filter((l) => l.seller.name.includes('Kripa'))}
            onOpenReader={handleOpenReader}
            onOpenPrintService={handleOpenPrintService}
            onOpenAiTools={handleOpenAiTools}
            onOpenScanner={() => setActiveTab('scanner')}
          />
        )}

      </main>

      {/* Footer */}
      <footer style={{ background: '#070A12', borderTop: '1px solid var(--border-light)', padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '0.5rem' }}>
          <span>StudyTrade Campus Ecosystem</span>
          <span>•</span>
          <button onClick={() => setShowCopyrightModal(true)} style={{ background: 'none', border: 'none', color: '#A78BFA', cursor: 'pointer' }}>
            Copyright & DMCA Policy
          </button>
          <span>•</span>
          <span>Local Printer Hub Network</span>
        </div>
        <div>© 2026 Study Trade — Buy, Sell, Scan & Print Platform for Students</div>
      </footer>

      {/* Modals */}
      {showCollegeModal && (
        <CollegePickerModal
          onClose={() => setShowCollegeModal(false)}
          colleges={colleges}
          selectedCollege={selectedCollege}
          setSelectedCollege={setSelectedCollege}
        />
      )}

      {showSellModal && (
        <SellUploadModal
          onClose={() => setShowSellModal(false)}
          onAddListing={handleAddListing}
          user={user}
        />
      )}

      {showCopyrightModal && (
        <CopyrightModal
          onClose={() => setShowCopyrightModal(false)}
        />
      )}

    </div>
  );
}

