import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, ExternalLink, ChevronDown, ChevronUp, Plus, Award, Info, AlertTriangle } from 'lucide-react';
import { GlobalHeader } from './GlobalHeader';
import { Breadcrumb } from './Breadcrumb';
import { AddListingForm } from './AddListingForm';
import { mockListings } from '../data/mockListings';
import { categoryThemes } from '../data/categories';
import type { Listing } from '../types';

export const ListingDirectory: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedListings, setExpandedListings] = useState<Set<string>>(new Set());
  const [showAddListingForm, setShowAddListingForm] = useState(false);

  const categoryTheme = categoryThemes[category || 'other'] || categoryThemes['other'];
  
  // Define proper breadcrumb hierarchy based on category
  const getBreadcrumbItems = (category: string) => {
    const baseItems = [{ label: 'hOMe', path: '/' }];
    
    // Skoolies subcategories
    const skooliesSubcategories = [
      'full-size-dog-nose', 'full-size-flat-nose', 'mid-size-dog-nose', 
      'midsize-flat-nose', 'mid-size-flat-nose', 'small-size-dog-nose', 
      'short-bus', 'vintage'
    ];
    
    // Van Life subcategories
    const vanLifeSubcategories = [
      'accessible', 'box-wagon', 'ambulance', 'car', 'delivery-truck',
      'full-size-van', 'mini-van', 'panel-van', 'vw', 'unique', 'van-stories'
    ];
    
    // Tiny Home Life subcategories
    const tinyHomeSubcategories = [
      'accessible-tiny', 'on-wheels', 'cabin', 'dome', 'earthship',
      'shipping-container', 'treehouse', 'vardo', 'yurt', 'other-tiny',
      'dreamers-future-owners-tiny'
    ];
    
    // RV Life - Motorhome subcategories
    const motorhomeSubcategories = [
      'accessible-motorhome', 'small-motorhome', 'medium-motorhome',
      'large-motorhome', 'motorcoach', 'wanderlodge', 'other-motorhome',
      'dreamers-future-owners-motorhome'
    ];
    
    // RV Life - Trailer subcategories
    const trailerSubcategories = [
      'accessible-trailer', 'truck-bed-camper', 'micro-trailer',
      'small-trailer', 'medium-trailer', 'large-trailer', '5th-wheel',
      'airstream', 'unique-trailer', 'dreamers-future-owners-trailer'
    ];
    
    if (skooliesSubcategories.includes(category)) {
      return [
        ...baseItems,
        { label: 'nOMads', path: '/nomads' },
        { label: 'bus life', path: '/nomads/bus-life' },
        { label: 'skoolies', path: '/nomads/skoolies' },
        { label: categoryTheme.name.toLowerCase(), path: `/directory/${category}` }
      ];
    }
    
    if (vanLifeSubcategories.includes(category)) {
      return [
        ...baseItems,
        { label: 'nOMads', path: '/nomads' },
        { label: 'van life', path: '/nomads/van-life' },
        { label: categoryTheme.name.toLowerCase(), path: `/directory/${category}` }
      ];
    }
    
    if (tinyHomeSubcategories.includes(category)) {
      return [
        ...baseItems,
        { label: 'nOMads', path: '/nomads' },
        { label: 'tiny hOMe life', path: '/nomads/tiny-home-life' },
        { label: categoryTheme.name.toLowerCase(), path: `/directory/${category}` }
      ];
    }
    
    if (motorhomeSubcategories.includes(category)) {
      return [
        ...baseItems,
        { label: 'nOMads', path: '/nomads' },
        { label: 'RV life', path: '/nomads/rv-life' },
        { label: 'motorhome', path: '/nomads/rv-life/motorhome' },
        { label: categoryTheme.name.toLowerCase(), path: `/directory/${category}` }
      ];
    }
    
    if (trailerSubcategories.includes(category)) {
      return [
        ...baseItems,
        { label: 'nOMads', path: '/nomads' },
        { label: 'RV life', path: '/nomads/rv-life' },
        { label: 'trailer', path: '/nomads/rv-life/trailer' },
        { label: categoryTheme.name.toLowerCase(), path: `/directory/${category}` }
      ];
    }
    
    // Main categories or other categories
    const mainCategories = ['nomads', 'bus-life', 'van-life', 'housetruck-life', 'rv-life', 'tiny-home-life', 'boat-like', 'bike-life', 'hike-life'];
    
    if (mainCategories.includes(category)) {
      if (category === 'nomads') {
        return [
          ...baseItems,
          { label: 'nOMads', path: '/nomads' }
        ];
      } else {
        return [
          ...baseItems,
          { label: 'nOMads', path: '/nomads' },
          { label: categoryTheme.name.toLowerCase(), path: `/directory/${category}` }
        ];
      }
    }
    
    // Default fallback
    return [
      ...baseItems,
      { label: categoryTheme.name.toLowerCase(), path: `/directory/${category}` }
    ];
  };

  const breadcrumbItems = getBreadcrumbItems(category || '');

  const filteredListings = useMemo(() => {
    return mockListings.filter(listing => {
      const matchesCategory = listing.categories.includes(category || '');
      const matchesSearch = searchQuery === '' || 
        listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.hashtags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        listing.location.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.location.state?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.location.province?.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [category, searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const toggleExpanded = (listingId: string) => {
    const newExpanded = new Set(expandedListings);
    if (newExpanded.has(listingId)) {
      newExpanded.delete(listingId);
    } else {
      newExpanded.add(listingId);
    }
    setExpandedListings(newExpanded);
  };

  const handleAddFirstListing = () => {
    setShowAddListingForm(true);
  };

  const getOwnershipIcon = (type: string) => {
    switch (type) {
      case 'personal': return Users;
      case 'affiliate': return Award;
      case 'community-found': return Info;
      default: return Users;
    }
  };

  const getOwnershipColor = (type: string) => {
    switch (type) {
      case 'personal': return '#10B981';
      case 'affiliate': return '#F59E0B';
      case 'community-found': return '#3B82F6';
      default: return '#10B981';
    }
  };

  const getOwnershipLabel = (type: string) => {
    switch (type) {
      case 'personal': return 'Personal';
      case 'affiliate': return 'Affiliate';
      case 'community-found': return 'Community Found';
      default: return 'Personal';
    }
  };

  const renderListing = (listing: Listing) => {
    const isExpanded = expandedListings.has(listing.id);
    const OwnershipIcon = getOwnershipIcon(listing.ownership.type);
    const ownershipColor = getOwnershipColor(listing.ownership.type);
    const ownershipLabel = getOwnershipLabel(listing.ownership.type);
    
    return (
      <div key={listing.id} className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden shadow-xl">
        {/* Image Gallery */}
        {listing.images.length > 0 && (
          <div className="relative h-64 overflow-hidden">
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
            {listing.images.length > 1 && (
              <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded-full text-sm">
                +{listing.images.length - 1} more
              </div>
            )}
            
            {/* Ownership Badge */}
            <div className="absolute top-4 left-4">
              <div 
                className="flex items-center space-x-2 px-3 py-1 rounded-full text-white text-sm font-medium"
                style={{ backgroundColor: ownershipColor + 'CC' }}
              >
                <OwnershipIcon className="h-4 w-4" />
                <span>{ownershipLabel}</span>
              </div>
            </div>
          </div>
        )}

        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">{listing.title}</h3>
              <div className="flex items-center text-gray-300 text-sm mb-2">
                <MapPin className="h-4 w-4 mr-1" />
                <span>
                  {listing.location.country}
                  {listing.location.state && `, ${listing.location.state}`}
                  {listing.location.province && `, ${listing.location.province}`}
                </span>
              </div>
              <div className="flex items-center text-gray-300 text-sm">
                <Calendar className="h-4 w-4 mr-1" />
                <span>{new Date(listing.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
            <div className="flex flex-col items-end space-y-2">
              {listing.verified && (
                <div className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                  ✓ Verified
                </div>
              )}
              
              {/* Ownership Info */}
              <div 
                className="flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium"
                style={{ 
                  backgroundColor: ownershipColor + '20',
                  border: `1px solid ${ownershipColor}40`,
                  color: ownershipColor
                }}
              >
                <OwnershipIcon className="h-3 w-3" />
                <span>{ownershipLabel}</span>
              </div>
            </div>
          </div>

          {/* Community Found Claim Notice */}
          {listing.ownership.type === 'community-found' && !listing.ownership.claimStatus?.isClaimed && (
            <div className="mb-4 p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
              <div className="flex items-start space-x-2">
                <AlertTriangle className="h-4 w-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-blue-200 text-sm">
                    <strong>Business Owner?</strong> This listing was added by a community member. 
                    You can claim it by contacting <strong>listing@wanderingfootprint.org</strong>
                  </p>
                  <p className="text-blue-300 text-xs mt-1">
                    Original listing agent: {listing.ownership.originalListingAgent.name} will receive affiliate credit
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Description */}
          <p className="text-gray-200 mb-4 leading-relaxed">
            {listing.description}
          </p>

          {/* Expandable About Section */}
          {listing.about && (
            <div className="mb-4">
              <button
                onClick={() => toggleExpanded(listing.id)}
                className="flex items-center text-blue-400 hover:text-blue-300 transition-colors mb-2"
              >
                <span className="font-medium">Read Full Story</span>
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4 ml-1" />
                ) : (
                  <ChevronDown className="h-4 w-4 ml-1" />
                )}
              </button>
              
              {isExpanded && (
                <div className="bg-navy-800/50 p-4 rounded-lg border border-white/10">
                  <p className="text-gray-200 leading-relaxed whitespace-pre-line">
                    {listing.about}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Vehicle Information */}
          {listing.vehicle && (listing.vehicle.make || listing.vehicle.model || listing.vehicle.year) && (
            <div className="mb-4 p-3 bg-gray-800/30 border border-gray-600/30 rounded-lg">
              <h5 className="text-gray-300 font-medium mb-2 text-sm">Vehicle Details</h5>
              <div className="flex flex-wrap gap-2 text-sm">
                {listing.vehicle.make && (
                  <span className="px-2 py-1 bg-gray-700/50 text-gray-200 rounded">
                    {listing.vehicle.make}
                  </span>
                )}
                {listing.vehicle.model && (
                  <span className="px-2 py-1 bg-gray-700/50 text-gray-200 rounded">
                    {listing.vehicle.model}
                  </span>
                )}
                {listing.vehicle.year && (
                  <span className="px-2 py-1 bg-gray-700/50 text-gray-200 rounded">
                    {listing.vehicle.year}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-4">
            {listing.categories.map(cat => {
              const theme = categoryThemes[cat] || categoryThemes['other'];
              return (
                <span
                  key={cat}
                  className="px-3 py-1 rounded-full text-xs font-medium border"
                  style={{
                    color: theme.color,
                    borderColor: theme.color + '40',
                    backgroundColor: theme.color + '10'
                  }}
                >
                  {theme.name}
                </span>
              );
            })}
          </div>

          {/* Hashtags */}
          {listing.hashtags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {listing.hashtags.map(tag => (
                <span
                  key={tag}
                  className="text-blue-400 text-sm hover:text-blue-300 cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Social Links */}
          {listing.socialLinks.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-4">
              {listing.socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-400 hover:text-blue-300 transition-colors text-sm"
                >
                  <ExternalLink className="h-3 w-3 mr-1" />
                  <span className="capitalize">{link.platform}</span>
                  {link.isAffiliate && (
                    <span className="ml-1 text-yellow-400 text-xs">*</span>
                  )}
                </a>
              ))}
            </div>
          )}

          {/* Affiliate Credit Info */}
          {listing.ownership.affiliateCredit.bonusTokensEarned > 0 && (
            <div className="mb-4 p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
              <div className="flex items-center space-x-2 text-green-200 text-sm">
                <Award className="h-4 w-4" />
                <span>
                  Original listing agent has earned {listing.ownership.affiliateCredit.bonusTokensEarned} bonus tokens
                </span>
              </div>
            </div>
          )}

          {/* Contact */}
          {listing.email && (
            <div className="pt-4 border-t border-white/10">
              <a
                href={`mailto:${listing.email}`}
                className="text-blue-400 hover:text-blue-300 transition-colors text-sm"
              >
                Contact: {listing.email}
              </a>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div 
      className="min-h-screen relative font-lato footprints-cursor"
      style={{
        backgroundImage: `url("https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/photo2025-07-3112-17-05-1753989458873-225019963.jpg")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      {/* Global Header */}
      <GlobalHeader onSearch={handleSearch} currentCategory={category} />

      {/* Content */}
      <div className="relative z-10 min-h-[calc(100vh-5rem)]">
        {/* Header */}
        <header className="p-8">
          <Breadcrumb items={breadcrumbItems} />
          
          <div className="text-center mb-8">
            <div 
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 shadow-2xl"
              style={{ backgroundColor: categoryTheme.color }}
            >
              <span className="text-2xl font-bold text-white">
                {categoryTheme.name.substring(0, 3).toUpperCase()}
              </span>
            </div>
            <h1 
              className="text-4xl md:text-6xl font-serif mb-4 tracking-wide text-shadow-lg"
              style={{ color: categoryTheme.color }}
            >
              {categoryTheme.name}
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed text-shadow">
              Connect with the {categoryTheme.name.toLowerCase()} community
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder={`Search ${categoryTheme.name.toLowerCase()} listings...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </header>

        {/* Listings */}
        <div className="px-8 pb-8">
          {filteredListings.length > 0 ? (
            <div className="max-w-4xl mx-auto space-y-8">
              {filteredListings.map(renderListing)}
            </div>
          ) : (
            <div className="max-w-4xl mx-auto text-center py-16">
              <div className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl p-12">
                <div 
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6"
                  style={{ backgroundColor: categoryTheme.color + '20', border: `2px solid ${categoryTheme.color}` }}
                >
                  <Users className="h-8 w-8" style={{ color: categoryTheme.color }} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  No {categoryTheme.name} listings yet
                </h3>
                <p className="text-gray-300 mb-8 max-w-md mx-auto">
                  Be the first to share your {categoryTheme.name.toLowerCase()} story with the community!
                </p>
                <button
                  onClick={handleAddFirstListing}
                  className="inline-flex items-center px-8 py-3 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-xl"
                  style={{ 
                    backgroundColor: categoryTheme.color,
                    color: categoryTheme.color === '#FACC15' ? '#000000' : '#FFFFFF'
                  }}
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Add First Listing
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Listing Form */}
      <AddListingForm
        isOpen={showAddListingForm}
        onClose={() => setShowAddListingForm(false)}
        selectedCategory={category}
      />
    </div>
  );
};
