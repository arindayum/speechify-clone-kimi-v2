import { useState } from 'react';
import { Search, Star, TrendingUp, Clock, BookOpen } from 'lucide-react';

interface Book {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  rating: number;
  duration: string;
  category: string;
}

const featuredBooks: Book[] = [
  {
    id: '1',
    title: 'Atomic Habits',
    author: 'James Clear',
    coverImage: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop',
    rating: 4.8,
    duration: '5h 35m',
    category: 'Self-Help',
  },
  {
    id: '2',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    coverImage: 'https://images.unsplash.com/photo-1554774853-719586f8c277?w=400&h=600&fit=crop',
    rating: 4.7,
    duration: '4h 12m',
    category: 'Finance',
  },
  {
    id: '3',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    coverImage: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&h=600&fit=crop',
    rating: 4.6,
    duration: '15h 30m',
    category: 'History',
  },
  {
    id: '4',
    title: 'Deep Work',
    author: 'Cal Newport',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop',
    rating: 4.5,
    duration: '7h 45m',
    category: 'Productivity',
  },
];

const categories = [
  'All', 'Fiction', 'Non-Fiction', 'Business', 'Self-Help', 
  'Science', 'History', 'Biography', 'Technology'
];

export function BookStoreView() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="flex flex-col h-full bg-black pb-24">
      {/* Header */}
      <div className="px-4 py-4 border-b border-zinc-800">
        <h1 className="text-2xl font-bold text-white mb-4">Book Store</h1>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search audiobooks..."
            className="w-full pl-10 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white'
                  : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Trending Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-semibold text-white">Trending Now</h2>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {featuredBooks.map((book) => (
              <div
                key={book.id}
                className="flex-shrink-0 w-36 cursor-pointer group"
              >
                {/* Cover */}
                <div className="relative w-36 h-52 rounded-xl overflow-hidden bg-zinc-800 mb-3 shadow-lg">
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  
                  {/* Rating Badge */}
                  <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-full">
                    <Star className="w-3 h-3 text-yellow-400" fill="yellow" />
                    <span className="text-xs text-white font-medium">{book.rating}</span>
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-sm font-medium text-white line-clamp-2 mb-1">
                  {book.title}
                </h3>
                <p className="text-xs text-zinc-500 mb-1">{book.author}</p>
                <div className="flex items-center gap-1 text-xs text-zinc-600">
                  <Clock className="w-3 h-3" />
                  <span>{book.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* New Arrivals */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-semibold text-white">New Arrivals</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {featuredBooks.slice(0, 4).map((book) => (
              <div
                key={`new-${book.id}`}
                className="flex gap-3 p-3 bg-zinc-900 rounded-xl hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <div className="w-16 h-24 rounded-lg overflow-hidden bg-zinc-800 flex-shrink-0">
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-white line-clamp-2 mb-1">
                    {book.title}
                  </h3>
                  <p className="text-xs text-zinc-500 mb-2">{book.author}</p>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-400" fill="yellow" />
                    <span className="text-xs text-zinc-400">{book.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
