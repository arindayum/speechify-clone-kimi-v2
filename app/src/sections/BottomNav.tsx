import { Home, Library, Plus, BookOpen, User } from 'lucide-react';
import type { ViewState } from '@/types';

interface BottomNavProps {
  currentView: ViewState;
  onViewChange: (view: ViewState) => void;
  onAddClick: () => void;
}

const navItems: { id: ViewState; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
  { id: 'library', label: 'Library', icon: <Library className="w-5 h-5" /> },
  { id: 'bookstore', label: 'Book Store', icon: <BookOpen className="w-5 h-5" /> },
  { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
];

export function BottomNav({ currentView, onViewChange, onAddClick }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 z-50">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.slice(0, 2).map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
              currentView === item.id
                ? 'text-indigo-500'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}

        {/* Add Button */}
        <button
          onClick={onAddClick}
          className="w-14 h-14 bg-indigo-600 rounded-full flex items-center justify-center -mt-6 shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition-colors"
        >
          <Plus className="w-6 h-6 text-white" />
        </button>

        {navItems.slice(2).map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
              currentView === item.id
                ? 'text-indigo-500'
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
      
      {/* Safe area padding for mobile */}
      <div className="h-safe-area-inset-bottom bg-zinc-900" />
    </div>
  );
}
