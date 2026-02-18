import { useState, useRef } from 'react';
import { 
  Bookmark, 
  Type, 
  List, 
  MoreHorizontal,
  MessageSquare,
  FileText,
  Headphones,
  HelpCircle,
  ChevronLeft,
  Play,
  Pause,
  RotateCcw,
  RotateCw
} from 'lucide-react';
import type { Document, Voice, TabType } from '@/types';

interface PlayerViewProps {
  document: Document;
  voices: Voice[];
  selectedVoice: Voice | null;
  onVoiceChange: (voice: Voice) => void;
  playback: {
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    speed: number;
  };
  onPlayPause: () => void;
  onSkip: (seconds: number) => void;
  onSpeedChange: (speed: number) => void;
  onBack: () => void;
  onDownload: () => void;
}

const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
  { id: 'ai-chat', label: 'AI Chat', icon: <MessageSquare className="w-4 h-4" /> },
  { id: 'summary', label: 'Summary', icon: <FileText className="w-4 h-4" /> },
  { id: 'podcast', label: 'Podcast', icon: <Headphones className="w-4 h-4" /> },
  { id: 'quiz', label: 'Quiz', icon: <HelpCircle className="w-4 h-4" /> },
];

const speedOptions = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3];

export function PlayerView({
  document,
  voices,
  selectedVoice,
  onVoiceChange,
  playback,
  onPlayPause,
  onSkip,
  onSpeedChange,
  onBack,
}: PlayerViewProps) {
  const [activeTab, setActiveTab] = useState<TabType>('podcast');
  const [showVoiceSelector, setShowVoiceSelector] = useState(false);
  const [showSpeedSelector, setShowSpeedSelector] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = playback.duration > 0 
    ? (playback.currentTime / playback.duration) * 100 
    : 0;

  // Split content into pages (simplified)
  const pages = document.content.split('\n\n').filter(p => p.trim());
  const currentPageNum = Math.min(
    Math.floor((playback.currentTime / playback.duration) * document.totalPages) + 1,
    document.totalPages
  );

  return (
    <div className="flex flex-col h-full bg-black">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
        <button 
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-800 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-800 transition-colors">
            <Bookmark className="w-5 h-5 text-zinc-400" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-800 transition-colors">
            <Type className="w-5 h-5 text-zinc-400" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-800 transition-colors">
            <List className="w-5 h-5 text-zinc-400" />
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-zinc-800 transition-colors">
            <MoreHorizontal className="w-5 h-5 text-zinc-400" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex px-4 py-3 gap-2 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-zinc-800 text-white'
                : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div 
        ref={contentRef}
        className="flex-1 overflow-y-auto px-6 py-4"
      >
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-white mb-2 text-center">
            {document.title}
          </h1>
          
          <div className="prose prose-invert max-w-none">
            {pages.map((page, index) => (
              <p 
                key={index} 
                className={`text-base leading-relaxed mb-4 ${
                  index === currentPageNum - 1 ? 'text-white' : 'text-zinc-400'
                }`}
              >
                {page}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Playback Controls */}
      <div className="border-t border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
        {/* Progress Bar */}
        <div className="px-4 pt-3">
          <div className="flex items-center gap-3 text-xs text-zinc-500 mb-1">
            <span>{formatTime(playback.currentTime)}</span>
            <span className="flex-1 text-center">{currentPageNum} of {document.totalPages}</span>
            <span>{formatTime(playback.duration)}</span>
          </div>
          <div className="relative h-1 bg-zinc-700 rounded-full overflow-hidden">
            <div 
              className="absolute h-full bg-indigo-500 rounded-full transition-all duration-100"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center justify-between px-6 py-4">
          {/* Voice/Language Selector */}
          <div className="relative">
            <button
              onClick={() => setShowVoiceSelector(!showVoiceSelector)}
              className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors"
            >
              <span className="text-2xl">{selectedVoice?.flag || '🌐'}</span>
            </button>
            
            {showVoiceSelector && (
              <div className="absolute bottom-full left-0 mb-2 w-64 bg-zinc-800 rounded-xl shadow-xl border border-zinc-700 overflow-hidden z-50">
                <div className="p-2 max-h-64 overflow-y-auto">
                  {voices.map((voice) => (
                    <button
                      key={voice.id}
                      onClick={() => {
                        onVoiceChange(voice);
                        setShowVoiceSelector(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left hover:bg-zinc-700 transition-colors ${
                        selectedVoice?.id === voice.id ? 'bg-zinc-700' : ''
                      }`}
                    >
                      <span className="text-xl">{voice.flag}</span>
                      <div className="flex-1">
                        <p className="text-sm text-white font-medium">{voice.name}</p>
                        <p className="text-xs text-zinc-500">{voice.lang}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Skip Backward */}
          <button
            onClick={() => onSkip(-10)}
            className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors relative"
          >
            <RotateCcw className="w-5 h-5 text-white" />
            <span className="absolute text-[8px] font-bold text-white">10</span>
          </button>

          {/* Play/Pause */}
          <button
            onClick={onPlayPause}
            className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/30"
          >
            {playback.isPlaying ? (
              <Pause className="w-7 h-7 text-white" fill="white" />
            ) : (
              <Play className="w-7 h-7 text-white ml-1" fill="white" />
            )}
          </button>

          {/* Skip Forward */}
          <button
            onClick={() => onSkip(10)}
            className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors relative"
          >
            <RotateCw className="w-5 h-5 text-white" />
            <span className="absolute text-[8px] font-bold text-white">10</span>
          </button>

          {/* Speed Selector */}
          <div className="relative">
            <button
              onClick={() => setShowSpeedSelector(!showSpeedSelector)}
              className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-zinc-700 transition-colors"
            >
              <span className="text-sm font-bold text-white">{playback.speed}x</span>
            </button>
            
            {showSpeedSelector && (
              <div className="absolute bottom-full right-0 mb-2 w-20 bg-zinc-800 rounded-xl shadow-xl border border-zinc-700 overflow-hidden z-50">
                <div className="p-1 max-h-48 overflow-y-auto">
                  {speedOptions.map((speed) => (
                    <button
                      key={speed}
                      onClick={() => {
                        onSpeedChange(speed);
                        setShowSpeedSelector(false);
                      }}
                      className={`w-full px-3 py-2 rounded-lg text-sm hover:bg-zinc-700 transition-colors ${
                        playback.speed === speed ? 'bg-indigo-600 text-white' : 'text-zinc-300'
                      }`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close selectors */}
      {(showVoiceSelector || showSpeedSelector) && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowVoiceSelector(false);
            setShowSpeedSelector(false);
          }}
        />
      )}
    </div>
  );
}
