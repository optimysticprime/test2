import React from 'react';
import { Search, Globe, User, Heart } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange }) => {
  return (
    <header className="bg-white shadow-sm border-b border-stone-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-4">
            <Globe className="h-8 w-8 text-amber-600" />
            <div>
              <h1 className="text-2xl font-serif text-stone-800 font-bold">Wandering Home</h1>
              <p className="text-xs text-stone-500 -mt-1">Curated stays & experiences</p>
            </div>
          </div>
          
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-stone-400" />
              <input
                type="text"
                placeholder="Search destinations, experiences, or dream stays..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-12 pr-6 py-3 border border-stone-300 rounded-full focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-stone-50 text-stone-700 placeholder-stone-500"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <button className="flex items-center space-x-2 text-stone-700 hover:text-amber-600 font-medium transition-colors">
              <Heart className="h-5 w-5" />
              <span className="hidden sm:inline">Wishlist</span>
            </button>
            <button className="text-stone-700 hover:text-amber-600 font-medium transition-colors">
              Share Your Story
            </button>
            <button className="flex items-center space-x-2 bg-amber-600 text-white px-6 py-2 rounded-full hover:bg-amber-700 transition-colors">
              <User className="h-4 w-4" />
              <span>Account</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
