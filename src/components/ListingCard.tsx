import React from 'react';
import { MapPin, User, CheckCircle } from 'lucide-react';
import { Listing, CategoryTheme } from '../types';

interface ListingCardProps {
  listing: Listing;
  categoryTheme: CategoryTheme;
  onClick: () => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing, categoryTheme, onClick }) => {
  const getLocationString = () => {
    const { country, province, state } = listing.location;
    if (province) return `${province}, ${country}`;
    if (state) return `${state}, ${country}`;
    return country;
  };

  return (
    <article 
      className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={listing.images[0]}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        
        {/* Image count indicator */}
        {listing.images.length > 1 && (
          <div className="absolute top-4 right-4 bg-black/70 text-white px-2 py-1 rounded-full text-sm">
            1/{listing.images.length}
          </div>
        )}

        {/* Verified badge */}
        {listing.verified && (
          <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-sm flex items-center space-x-1">
            <CheckCircle className="h-3 w-3" />
            <span>Verified</span>
          </div>
        )}

        {/* Title overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 
            className="text-xl font-bold text-shadow-lg"
            style={{ color: categoryTheme.color }}
          >
            {listing.title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Location */}
        <div className="flex items-center space-x-2 text-gray-300 mb-3">
          <MapPin className="h-4 w-4" />
          <span className="text-sm">{getLocationString()}</span>
        </div>

        {/* Description */}
        <p className="text-gray-200 text-sm leading-relaxed mb-4 line-clamp-2">
          {listing.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {listing.hashtags.slice(0, 3).map(tag => (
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
          {listing.hashtags.length > 3 && (
            <span className="px-2 py-1 bg-white/10 text-gray-300 border border-white/20 rounded-full text-xs">
              +{listing.hashtags.length - 3}
            </span>
          )}
        </div>

        {/* Creator */}
        <div className="flex items-center space-x-3 pt-4 border-t border-white/20">
          <img
            src={listing.createdBy.avatar}
            alt={listing.createdBy.name}
            className="w-8 h-8 rounded-full"
          />
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-white">
                {listing.createdBy.name}
              </span>
              {listing.createdBy.verified && (
                <CheckCircle className="h-4 w-4 text-blue-400" />
              )}
            </div>
            <span className="text-xs text-gray-400">Creator</span>
          </div>
        </div>
      </div>
    </article>
  );
};
