import React, { useMemo } from 'react';
import { Search, Tag, MapPin, Plus } from 'lucide-react';
import { categoryThemes } from '../data/categories';
import { mockListings } from '../data/mockData';

interface SearchSuggestionsProps {
  query: string;
  onSelect: (type: 'category' | 'listing' | 'new-category', value: string) => void;
  onClose: () => void;
}

export const SearchSuggestions: React.FC<SearchSuggestionsProps> = ({ 
  query, 
  onSelect, 
  onClose 
}) => {
  const suggestions = useMemo(() => {
    const lowerQuery = query.toLowerCase();
    
    // Category suggestions
    const categoryMatches = Object.entries(categoryThemes)
      .filter(([key, theme]) => 
        theme.name.toLowerCase().includes(lowerQuery) ||
        key.toLowerCase().includes(lowerQuery)
      )
      .slice(0, 3)
      .map(([key, theme]) => ({
        type: 'category' as const,
        id: key,
        title: theme.name,
        subtitle: 'Category',
        color: theme.color
      }));

    // Listing suggestions
    const listingMatches = mockListings
      .filter(listing => {
        const searchableText = [
          listing.title,
          listing.description,
          listing.location.country,
          listing.location.province || '',
          listing.location.state || '',
          ...listing.hashtags,
          ...listing.categories
        ].join(' ').toLowerCase();
        
        return searchableText.includes(lowerQuery);
      })
      .slice(0, 4)
      .map(listing => ({
        type: 'listing' as const,
        id: listing.id,
        title: listing.title,
        subtitle: `${listing.location.country} • ${listing.categories[0]}`,
        color: categoryThemes[listing.categories[0]]?.color || '#6B7280'
      }));

    return {
      categories: categoryMatches,
      listings: listingMatches,
      hasResults: categoryMatches.length > 0 || listingMatches.length > 0
    };
  }, [query]);

  const handleNewCategory = () => {
    onSelect('new-category', query);
    onClose();
  };

  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-navy-900/95 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl max-h-96 overflow-y-auto z-50">
      {/* Categories */}
      {suggestions.categories.length > 0 && (
        <div className="p-4 border-b border-white/10">
          <h3 className="text-sm font-medium text-gray-300 mb-3 flex items-center space-x-2">
            <Tag className="h-4 w-4" />
            <span>Categories</span>
          </h3>
          <div className="space-y-2">
            {suggestions.categories.map(category => (
              <button
                key={category.id}
                onClick={() => onSelect('category', category.id)}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-white/10 transition-colors text-left"
              >
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <div className="flex-1">
                  <div className="text-white font-medium">{category.title}</div>
                  <div className="text-gray-400 text-sm">{category.subtitle}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Listings */}
      {suggestions.listings.length > 0 && (
        <div className="p-4 border-b border-white/10">
          <h3 className="text-sm font-medium text-gray-300 mb-3 flex items-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span>Listings</span>
          </h3>
          <div className="space-y-2">
            {suggestions.listings.map(listing => (
              <button
                key={listing.id}
                onClick={() => onSelect('listing', listing.id)}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-white/10 transition-colors text-left"
              >
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: listing.color }}
                />
                <div className="flex-1">
                  <div className="text-white font-medium">{listing.title}</div>
                  <div className="text-gray-400 text-sm">{listing.subtitle}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Create New Category */}
      {!suggestions.hasResults && query.length > 2 && (
        <div className="p-4">
          <button
            onClick={handleNewCategory}
            className="w-full flex items-center space-x-3 p-4 rounded-lg border-2 border-dashed border-white/20 hover:border-white/40 hover:bg-white/5 transition-colors text-left"
          >
            <Plus className="h-5 w-5 text-amber-500" />
            <div className="flex-1">
              <div className="text-white font-medium">Create "{query}" category</div>
              <div className="text-gray-400 text-sm">New category will be reviewed by admin</div>
            </div>
          </button>
        </div>
      )}

      {/* No Results */}
      {!suggestions.hasResults && query.length <= 2 && (
        <div className="p-6 text-center">
          <Search className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <p className="text-gray-400">Type at least 3 characters to see suggestions</p>
        </div>
      )}
    </div>
  );
};
