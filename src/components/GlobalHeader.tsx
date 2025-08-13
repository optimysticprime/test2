import React, { useState, useRef, useEffect } from 'react';
import { Search, Plus, Settings, User, Map } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AddListingForm } from './AddListingForm';
import { SearchSuggestions } from './SearchSuggestions';
import { categoryThemes } from '../data/categories';
import { mockListings } from '../data/mockData';

interface GlobalHeaderProps {
  onSearch?: (query: string) => void;
  currentCategory?: string;
}

export const GlobalHeader: React.FC<GlobalHeaderProps> = ({ onSearch, currentCategory }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef<HTMLDivElement>(null);

  const categoryTheme = currentCategory ? categoryThemes[currentCategory] || categoryThemes['other'] : categoryThemes['other'];

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setShowSuggestions(query.length > 0);
    if (onSearch) {
      onSearch(query);
    }
  };

  const handleSearchSelect = (type: 'category' | 'listing', value: string) => {
    if (type === 'category') {
      navigate(`/directory/${value}`);
    } else {
      navigate(`/listing/${value}`);
    }
    setSearchQuery('');
    setShowSuggestions(false);
  };

  const handleAdminAccess = () => {
    // Simple admin check - in production, this would be proper authentication
    const adminPassword = prompt('Enter admin password:');
    if (adminPassword === 'wandering2024') {
      setIsAdminMode(true);
      navigate('/admin');
    } else if (adminPassword !== null) {
      alert('Invalid password');
    }
  };

  const handleMapView = () => {
    navigate('/map');
  };

  const isHomePage = location.pathname === '/';

  return (
    <>
      <header className="bg-slate-900/95 backdrop-blur-sm border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div 
              className="flex items-center space-x-4 cursor-pointer footprints-cursor"
              onClick={() => navigate('/')}
            >
              <img 
                src="https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/footprints-hd-1753997013416-748105510.png" 
                alt="Wandering hOMe Logo" 
                className="h-12 w-12 object-contain"
              />
              <div>
                <h1 className="text-2xl font-serif text-white font-bold">Wandering hOMe</h1>
                <p className="text-xs text-gray-300 -mt-1">support local. grow GLOBAL. RISE TOGETHER.</p>
              </div>
            </div>
            
            {/* Simplified Search */}
            <div className="flex-1 max-w-3xl mx-8 relative" ref={searchRef}>
              <div className="relative">
                <div className="flex items-center justify-center space-x-3 py-4 px-6 border border-white/20 rounded-full bg-slate-800/50 footprints-cursor">
                  <Search className="h-6 w-6 text-gray-400" />
                  <span className="text-gray-400 text-lg font-medium">search</span>
                </div>
              </div>
            </div>
            
            {/* Actions */}
            <div className="flex items-center space-x-4">
              {/* Add Listing Button - Plus symbol only with BLUE color #0000FF */}
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center justify-center w-12 h-12 rounded-full font-medium transition-colors hover:opacity-90 footprints-cursor"
                style={{ 
                  backgroundColor: '#0000FF',
                  color: 'white'
                }}
                title="Add Listing"
              >
                <Plus className="h-6 w-6" />
              </button>

              {/* Map View */}
              <button 
                onClick={handleMapView}
                className="flex items-center space-x-2 text-white hover:text-amber-400 font-medium transition-colors footprints-cursor"
                title="Map View"
              >
                <Map className="h-5 w-5" />
                <span className="hidden sm:inline">Map</span>
              </button>

              {/* Admin Access */}
              <button 
                onClick={handleAdminAccess}
                className="text-white hover:text-amber-400 transition-colors footprints-cursor"
                title="Admin Access"
              >
                <Settings className="h-5 w-5" />
              </button>

              {/* Account */}
              <button 
                className="flex items-center space-x-2 px-6 py-2 rounded-full hover:opacity-90 transition-colors footprints-cursor"
                style={{ backgroundColor: '#00ff00', color: 'black' }}
              >
                <User className="h-4 w-4" />
                <span>Account</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Add Listing Form Modal */}
      <AddListingForm
        isOpen={showAddForm}
        onClose={() => setShowAddForm(false)}
        selectedCategory={currentCategory}
      />
    </>
  );
};
