import { Search, Clock, MoreVertical, Play } from 'lucide-react';
import type { Document } from '@/types';

interface LibraryViewProps {
  documents: Document[];
  onSelectDocument: (id: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function LibraryView({ 
  documents, 
  onSelectDocument, 
  searchQuery, 
  onSearchChange 
}: LibraryViewProps) {
  const filteredDocuments = documents.filter(doc =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <div className="flex flex-col h-full bg-black pb-24">
      {/* Header */}
      <div className="px-4 py-4 border-b border-zinc-800">
        <h1 className="text-2xl font-bold text-white mb-4">Library</h1>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search your documents..."
            className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      {/* Document List */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {filteredDocuments.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-zinc-500">
            <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8" />
            </div>
            <p className="text-lg font-medium">No documents found</p>
            <p className="text-sm">Try a different search term</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredDocuments.map((doc) => (
              <div
                key={doc.id}
                onClick={() => onSelectDocument(doc.id)}
                className="flex items-center gap-4 p-3 bg-zinc-900 rounded-xl hover:bg-zinc-800 transition-colors cursor-pointer group"
              >
                {/* Cover */}
                <div className="w-16 h-20 rounded-lg overflow-hidden bg-zinc-800 flex-shrink-0">
                  {doc.coverImage ? (
                    <img
                      src={doc.coverImage}
                      alt={doc.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-700 to-zinc-800">
                      <span className="text-xl font-bold text-zinc-500">
                        {doc.title.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium truncate mb-1">
                    {doc.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-zinc-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDuration(doc.duration)}
                    </span>
                    <span>{doc.totalPages} pages</span>
                  </div>
                  
                  {/* Progress */}
                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${(doc.currentTime / doc.duration) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-zinc-500">
                      {Math.round((doc.currentTime / doc.duration) * 100)}%
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-indigo-500">
                    <Play className="w-4 h-4 text-white ml-0.5" fill="white" />
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-zinc-700 transition-colors">
                    <MoreVertical className="w-4 h-4 text-zinc-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
