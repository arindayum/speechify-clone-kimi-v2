import { Clock, Play } from 'lucide-react';
import type { Document } from '@/types';

interface ContinueListeningProps {
  documents: Document[];
  onSelectDocument: (id: string) => void;
}

export function ContinueListening({ documents, onSelectDocument }: ContinueListeningProps) {
  const formatRemainingTime = (totalSeconds: number, currentSeconds: number) => {
    const remaining = totalSeconds - currentSeconds;
    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    
    if (hours > 0) {
      return `${hours} hour${hours > 1 ? 's' : ''} ${minutes} min remaining`;
    }
    return `${minutes} minutes remaining`;
  };

  const formatLastPlayed = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / 86400000);
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return `${days} days ago`;
  };

  return (
    <div className="px-4 py-6">
      <h3 className="text-lg font-semibold text-white mb-4">Continue Listening</h3>
      
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {documents.map((doc) => (
          <div
            key={doc.id}
            onClick={() => onSelectDocument(doc.id)}
            className="flex-shrink-0 w-32 cursor-pointer group"
          >
            {/* Cover Image */}
            <div className="relative w-32 h-44 rounded-xl overflow-hidden bg-zinc-800 mb-2 shadow-lg">
              {doc.coverImage ? (
                <img
                  src={doc.coverImage}
                  alt={doc.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-700 to-zinc-800">
                  <span className="text-4xl font-bold text-zinc-500">
                    {doc.title.charAt(0)}
                  </span>
                </div>
              )}
              
              {/* Play overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                  <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-700">
                <div 
                  className="h-full bg-indigo-500"
                  style={{ width: `${(doc.currentTime / doc.duration) * 100}%` }}
                />
              </div>
            </div>
            
            {/* Title */}
            <h4 className="text-sm font-medium text-white line-clamp-2 mb-1">
              {doc.title}
            </h4>
            
            {/* Meta info */}
            <div className="flex items-center gap-1 text-xs text-zinc-500">
              <Clock className="w-3 h-3" />
              <span>{formatRemainingTime(doc.duration, doc.currentTime)}</span>
            </div>
            <p className="text-xs text-zinc-600 mt-0.5">
              {doc.lastPlayed && formatLastPlayed(doc.lastPlayed)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
