import { Play, Pause } from 'lucide-react';
import type { Document } from '@/types';

interface MiniPlayerProps {
  document: Document | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onClick: () => void;
}

export function MiniPlayer({ document, isPlaying, onPlayPause, onClick }: MiniPlayerProps) {
  if (!document) return null;

  const progressPercent = document.duration > 0 
    ? (document.currentTime / document.duration) * 100 
    : 0;

  const formatRemainingTime = (totalSeconds: number, currentSeconds: number) => {
    const remaining = totalSeconds - currentSeconds;
    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    
    if (hours > 0) {
      return `${hours} hour${hours > 1 ? 's' : ''} ${minutes} min remaining`;
    }
    return `${minutes} minutes remaining`;
  };

  return (
    <div 
      onClick={onClick}
      className="fixed bottom-[72px] left-4 right-4 bg-zinc-800 rounded-2xl p-3 shadow-xl z-40 cursor-pointer hover:bg-zinc-750 transition-colors"
    >
      <div className="flex items-center gap-3">
        {/* Cover Image */}
        <div className="w-12 h-12 rounded-lg overflow-hidden bg-zinc-700 flex-shrink-0">
          {document.coverImage ? (
            <img
              src={document.coverImage}
              alt={document.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-600 to-zinc-700">
              <span className="text-lg font-bold text-zinc-400">
                {document.title.charAt(0)}
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-white truncate">
            {document.title}
          </h4>
          <p className="text-xs text-zinc-500">
            {formatRemainingTime(document.duration, document.currentTime)}
          </p>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPlayPause();
          }}
          className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-500 transition-colors flex-shrink-0"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-white" fill="white" />
          ) : (
            <Play className="w-4 h-4 text-white ml-0.5" fill="white" />
          )}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mt-2 h-0.5 bg-zinc-700 rounded-full overflow-hidden">
        <div 
          className="h-full bg-indigo-500 rounded-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}
