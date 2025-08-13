import React from 'react';
import { Filter, X, Sliders } from 'lucide-react';
import { SearchFilters } from '../types';
import { categories, allTags } from '../data/listings';

interface FilterSidebarProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFiltersChange,
  isOpen,
  onToggle
}) => {
  const handleCategoryChange = (category: string) => {
    onFiltersChange({ ...filters, category });
  };

  const handleTagToggle = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter(t => t !== tag)
      : [...filters.tags, tag];
    onFiltersChange({ ...filters, tags: newTags });
  };

  const handlePriceRangeChange = (index: number, value: number) => {
    const newRange: [number, number] = [...filters.priceRange];
    newRange[index] = value;
    onFiltersChange({ ...filters, priceRange: newRange });
  };

  const handleRatingChange = (rating: number) => {
    onFiltersChange({ ...filters, rating });
  };

  const clearFilters = () => {
    onFiltersChange({
      query: filters.query,
      category: 'All',
      tags: [],
      priceRange: [0, 1000],
      rating: 0
    });
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={onToggle} />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed lg:sticky top-0 left-0 h-screen lg:h-auto w-80 bg-white shadow-xl z-50 
        transform transition-transform duration-300 ease-in-out overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        lg:rounded-2xl lg:border lg:border-stone-200
      `}>
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Sliders className="h-6 w-6 text-amber-600" />
              <h2 className="text-2xl font-serif text-stone-800">Refine Search</h2>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={clearFilters}
                className="text-sm text-amber-600 hover:text-amber-700 font-medium"
              >
                Clear all
              </button>
              <button onClick={onToggle} className="lg:hidden">
                <X className="h-6 w-6 text-stone-500" />
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className="mb-8">
            <h3 className="text-lg font-serif text-stone-800 mb-4">Experience Type</h3>
            <div className="space-y-3">
              {categories.map(category => (
                <label key={category} className="flex items-center group cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    checked={filters.category === category}
                    onChange={() => handleCategoryChange(category)}
                    className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-stone-300"
                  />
                  <span className="ml-3 text-stone-700 group-hover:text-amber-600 transition-colors">
                    {category}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="mb-8">
            <h3 className="text-lg font-serif text-stone-800 mb-4">Amenities & Features</h3>
            <div className="flex flex-wrap gap-2">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => handleTagToggle(tag)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    filters.tags.includes(tag)
                      ? 'bg-amber-100 text-amber-800 border-2 border-amber-300 shadow-sm'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200 border-2 border-transparent'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-8">
            <h3 className="text-lg font-serif text-stone-800 mb-4">Price Range</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <label className="block text-sm text-stone-600 mb-1">From</label>
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.priceRange[0]}
                    onChange={(e) => handlePriceRangeChange(0, parseInt(e.target.value) || 0)}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg text-stone-700 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
                <div className="text-stone-400 mt-6">—</div>
                <div className="flex-1">
                  <label className="block text-sm text-stone-600 mb-1">To</label>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.priceRange[1]}
                    onChange={(e) => handlePriceRangeChange(1, parseInt(e.target.value) || 1000)}
                    className="w-full px-4 py-2 border border-stone-300 rounded-lg text-stone-700 focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="text-xs text-stone-500">Per night in USD</div>
            </div>
          </div>

          {/* Rating */}
          <div className="mb-8">
            <h3 className="text-lg font-serif text-stone-800 mb-4">Guest Rating</h3>
            <div className="space-y-3">
              {[0, 3, 4, 4.5].map(rating => (
                <label key={rating} className="flex items-center group cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.rating === rating}
                    onChange={() => handleRatingChange(rating)}
                    className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-stone-300"
                  />
                  <span className="ml-3 text-stone-700 group-hover:text-amber-600 transition-colors">
                    {rating === 0 ? 'Any rating' : `${rating}+ stars & above`}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
