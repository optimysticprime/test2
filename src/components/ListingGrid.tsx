import React from 'react';
import { ListingCard } from './ListingCard';
import { Listing } from '../types';
import { Compass } from 'lucide-react';

interface ListingGridProps {
  listings: Listing[];
  loading?: boolean;
}

export const ListingGrid: React.FC<ListingGridProps> = ({ listings, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-sm overflow-hidden animate-pulse border border-stone-100">
            <div className="w-full h-80 bg-stone-200" />
            <div className="p-6 space-y-4">
              <div className="h-6 bg-stone-200 rounded w-3/4" />
              <div className="h-4 bg-stone-200 rounded w-1/2" />
              <div className="h-4 bg-stone-200 rounded w-full" />
              <div className="h-4 bg-stone-200 rounded w-2/3" />
              <div className="flex space-x-2">
                <div className="h-6 bg-stone-200 rounded-full w-16" />
                <div className="h-6 bg-stone-200 rounded-full w-20" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="mb-6">
          <Compass className="h-16 w-16 text-stone-300 mx-auto mb-4" />
        </div>
        <h3 className="text-2xl font-serif text-stone-800 mb-3">No destinations found</h3>
        <p className="text-stone-600 max-w-md mx-auto leading-relaxed">
          Your wanderlust awaits! Try adjusting your search criteria or explore different filters to discover amazing places.
        </p>
        <button className="mt-6 bg-amber-600 text-white px-8 py-3 rounded-full hover:bg-amber-700 transition-colors font-medium">
          Explore All Destinations
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {listings.map(listing => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
};
