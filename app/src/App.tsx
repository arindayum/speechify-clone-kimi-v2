import { useState, useEffect, useCallback } from 'react';
import { HeroSection } from '@/sections/HeroSection';
import { ContinueListening } from '@/sections/ContinueListening';
import { ImportSection } from '@/sections/ImportSection';
import { PlayerView } from '@/sections/PlayerView';
import { BottomNav } from '@/sections/BottomNav';
import { MiniPlayer } from '@/sections/MiniPlayer';
import { TextImportModal } from '@/sections/TextImportModal';
import { LibraryView } from '@/sections/LibraryView';
import { BookStoreView } from '@/sections/BookStoreView';
import { ProfileView } from '@/sections/ProfileView';
import { useTTS } from '@/hooks/useTTS';
import { useDocuments } from '@/hooks/useDocuments';
import type { ViewState, Voice } from '@/types';
import { toast } from 'sonner';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [isTextModalOpen, setIsTextModalOpen] = useState(false);
  const [librarySearch, setLibrarySearch] = useState('');
  
  const { 
    documents, 
    currentDocument, 
    selectDocument, 
    getContinueListening,
    addDocument,
    updateDocument,
    setCurrentDocument,
  } = useDocuments();
  
  const {
    voices,
    selectedVoice,
    setSelectedVoice,
    playback,
    setText,
    togglePlay,
    skip,
    setSpeed,
    formatTime,
    isSupported,
  } = useTTS();

  // Set text when document changes
  useEffect(() => {
    if (currentDocument) {
      setText(currentDocument.content);
    }
  }, [currentDocument, setText]);

  // Handle play/pause with document update
  const handlePlayPause = useCallback(() => {
    if (!currentDocument) return;
    
    if (!isSupported) {
      toast.error('Text-to-speech is not supported in your browser');
      return;
    }
    
    togglePlay();
    
    // Update document with current time
    if (playback.isPlaying) {
      updateDocument(currentDocument.id, { 
        currentTime: playback.currentTime 
      });
    }
  }, [currentDocument, isSupported, togglePlay, playback.isPlaying, playback.currentTime, updateDocument]);

  // Handle skip with document update
  const handleSkip = useCallback((seconds: number) => {
    skip(seconds);
    if (currentDocument) {
      updateDocument(currentDocument.id, { 
        currentTime: Math.max(0, playback.currentTime + seconds)
      });
    }
  }, [skip, currentDocument, playback.currentTime, updateDocument]);

  // Handle voice change
  const handleVoiceChange = useCallback((voice: Voice) => {
    setSelectedVoice(voice);
    toast.success(`Voice changed to ${voice.name}`);
  }, [setSelectedVoice]);

  // Handle speed change
  const handleSpeedChange = useCallback((speed: number) => {
    setSpeed(speed);
    toast.success(`Playback speed set to ${speed}x`);
  }, [setSpeed]);

  // Handle document selection
  const handleSelectDocument = useCallback((id: string) => {
    selectDocument(id);
    setCurrentView('player');
  }, [selectDocument]);

  // Handle text import
  const handleImportText = useCallback((title: string, content: string) => {
    const wordCount = content.split(/\s+/).length;
    const estimatedDuration = (wordCount / 150) * 60;
    
    const newDoc = addDocument({
      title,
      content,
      totalPages: Math.ceil(wordCount / 300),
      currentPage: 1,
      duration: estimatedDuration,
      currentTime: 0,
    });
    
    toast.success('Document imported successfully!');
    setCurrentDocument(newDoc);
    setCurrentView('player');
  }, [addDocument, setCurrentDocument]);

  // Handle download
  const handleDownload = useCallback(() => {
    if (!currentDocument) return;
    
    // Create a more comprehensive text file with metadata
    const content = `
Title: ${currentDocument.title}
Duration: ${formatTime(currentDocument.duration)}
Generated: ${new Date().toLocaleString()}

---

${currentDocument.content}
    `.trim();
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentDocument.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success('Document downloaded!');
  }, [currentDocument, formatTime]);

  // Render current view
  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="flex flex-col h-full overflow-y-auto pb-24">
            <HeroSection onTryNow={() => setIsTextModalOpen(true)} />
            <ContinueListening 
              documents={getContinueListening()} 
              onSelectDocument={handleSelectDocument}
            />
            <ImportSection onImportText={() => setIsTextModalOpen(true)} />
          </div>
        );
        
      case 'player':
        return currentDocument ? (
          <PlayerView
            document={currentDocument}
            voices={voices}
            selectedVoice={selectedVoice}
            onVoiceChange={handleVoiceChange}
            playback={playback}
            onPlayPause={handlePlayPause}
            onSkip={handleSkip}
            onSpeedChange={handleSpeedChange}
            onBack={() => setCurrentView('home')}
            onDownload={handleDownload}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-zinc-500">
            <p>No document selected</p>
            <button 
              onClick={() => setCurrentView('home')}
              className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-full"
            >
              Go Home
            </button>
          </div>
        );
        
      case 'library':
        return (
          <LibraryView
            documents={documents}
            onSelectDocument={handleSelectDocument}
            searchQuery={librarySearch}
            onSearchChange={setLibrarySearch}
          />
        );
        
      case 'bookstore':
        return <BookStoreView />;
        
      case 'profile':
        return <ProfileView />;
        
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-black text-white overflow-hidden">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {renderView()}
      </div>

      {/* Mini Player - shown when not in player view and has current document */}
      {currentView !== 'player' && currentDocument && (
        <MiniPlayer
          document={currentDocument}
          isPlaying={playback.isPlaying}
          onPlayPause={handlePlayPause}
          onClick={() => setCurrentView('player')}
        />
      )}

      {/* Bottom Navigation */}
      <BottomNav
        currentView={currentView}
        onViewChange={setCurrentView}
        onAddClick={() => setIsTextModalOpen(true)}
      />

      {/* Text Import Modal */}
      <TextImportModal
        isOpen={isTextModalOpen}
        onClose={() => setIsTextModalOpen(false)}
        onImport={handleImportText}
      />
    </div>
  );
}

export default App;
