import { useState, useMemo } from 'react';
import { Listing, SearchFilters } from '../types';
import { listings } from '../data/listings';

export const useListings = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: 'All',
    tags: [],
    priceRange: [0, 1000],
    rating: 0
  });

  const filteredListings = useMemo(() => {
    return listings.filter(listing => {
      // Text search
      if (filters.query) {
        const query = filters.query.toLowerCase();
        const searchableText = [
          listing.title,
          listing.description,
          listing.location,
          ...listing.tags,
          ...listing.amenities
        ].join(' ').toLowerCase();
        
        if (!searchableText.includes(query)) {
          return false;
        }
      }

      // Category filter
      if (filters.category !== 'All' && listing.category !== filters.category) {
        return false;
      }

      // Tags filter
      if (filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some(tag => 
          listing.tags.includes(tag)
        );
        if (!hasMatchingTag) {
          return false;
        }
      }

      // Price range filter
      const price = listing.currency === 'EUR' ? listing.price * 1.1 : listing.price; // Convert EUR to USD for comparison
      if (price < filters.priceRange[0] || price > filters.priceRange[1]) {
        return false;
      }

      // Rating filter
      if (filters.rating > 0 && listing.rating < filters.rating) {
        return false;
      }

      return true;
    });
  }, [filters]);

  return {
    listings: filteredListings,
    filters,
    setFilters
  };
};
