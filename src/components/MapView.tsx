import React, { useState, useMemo } from 'react';
import { ArrowLeft, Filter, MapPin, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockListings } from '../data/mockData';
import { categoryThemes } from '../data/categories';
import { ListingCard } from './ListingCard';

export const MapView: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedListing, setSelectedListing] = useState<string | null>(null);

  // Filter listings based on category and search
  const filteredListings = useMemo(() => {
    let filtered = mockListings;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(listing => 
        listing.categories.includes(selectedCategory)
      );
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(listing => {
        const searchableText = [
          listing.title,
          listing.description,
          listing.location.country,
          listing.location.province || '',
          listing.location.state || '',
          ...listing.hashtags,
          ...listing.categories
        ].join(' ').toLowerCase();
        
        return searchableText.includes(query);
      });
    }

    return filtered;
  }, [selectedCategory, searchQuery]);

  const categories = Object.entries(categoryThemes).map(([key, theme]) => ({
    id: key,
    name: theme.name,
    color: theme.color
  }));

  const handleListingClick = (listingId: string) => {
    navigate(`/listing/${listingId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-navy-900 to-slate-800">
      {/* Header */}
      <div className="bg-slate-900/95 backdrop-blur-sm border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate(-1)}
                className="text-white hover:text-amber-400 transition-colors"
              >
                <ArrowLeft className="h-6 w-6" />
              </button>
              <h1 className="text-2xl font-bold text-white">Map View</h1>
            </div>

            {/* Search */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search listings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-white/20 rounded-full focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-slate-800/50 text-white placeholder-gray-400"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-800/50 border border-white/20 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-amber-500"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Map Area */}
        <div className="flex-1 relative bg-slate-800">
          {/* Placeholder Map */}
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-700 to-slate-800">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-amber-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Interactive Map</h3>
              <p className="text-gray-300 mb-4">
                Map integration coming soon with Leaflet.js
              </p>
              <div className="text-sm text-gray-400">
                Showing {filteredListings.length} listings
                {selectedCategory !== 'all' && (
                  <span> in {categoryThemes[selectedCategory]?.name}</span>
                )}
              </div>
            </div>
          </div>

          {/* Map Pins Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {filteredListings.slice(0, 10).map((listing, index) => (
              <div
                key={listing.id}
                className="absolute pointer-events-auto"
                style={{
                  left: `${20 + (index % 5) * 15}%`,
                  top: `${20 + Math.floor(index / 5) * 20}%`
                }}
              >
                <button
                  onClick={() => setSelectedListing(listing.id)}
                  className="w-8 h-8 rounded-full border-2 border-white shadow-lg hover:scale-110 transition-transform"
                  style={{ 
                    backgroundColor: categoryThemes[listing.categories[0]]?.color || '#6B7280'
                  }}
                  title={listing.title}
                >
                  <MapPin className="h-4 w-4 text-white mx-auto" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Listings Sidebar */}
        <div className="w-96 bg-navy-900/90 backdrop-blur-sm border-l border-white/20 overflow-y-auto">
          <div className="p-6">
            <h2 className="text-lg font-bold text-white mb-4">
              Listings ({filteredListings.length})
            </h2>
            
            <div className="space-y-4">
              {filteredListings.map(listing => {
                const categoryTheme = categoryThemes[listing.categories[0]] || categoryThemes['other'];
                return (
                  <div
                    key={listing.id}
                    className={`cursor-pointer transition-all ${
                      selectedListing === listing.id ? 'ring-2 ring-amber-500' : ''
                    }`}
                    onClick={() => setSelectedListing(listing.id)}
                  >
                    <div className="bg-slate-800/50 rounded-lg p-4 hover:bg-slate-800/70 transition-colors">
                      <div className="flex items-start space-x-3">
                        <img
                          src={listing.images[0]}
                          alt={listing.title}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 
                            className="font-semibold text-sm mb-1 truncate"
                            style={{ color: categoryTheme.color }}
                          >
                            {listing.title}
                          </h3>
                          <p className="text-gray-300 text-xs mb-2">
                            {listing.location.country}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {listing.hashtags.slice(0, 2).map(tag => (
                              <span
                                key={tag}
                                className="px-2 py-1 text-xs rounded-full border border-white/20"
                                style={{ 
                                  backgroundColor: `${categoryTheme.color}20`,
                                  color: categoryTheme.color 
                                }}
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleListingClick(listing.id);
                        }}
                        className="w-full mt-3 px-3 py-2 text-xs rounded-lg border border-white/20 text-white hover:bg-white/10 transition-colors"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredListings.length === 0 && (
              <div className="text-center py-8">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-400">No listings found</p>
                <p className="text-gray-500 text-sm">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
