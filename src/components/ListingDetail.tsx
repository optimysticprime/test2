import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, MapPin, Mail, ExternalLink, User, CheckCircle, AlertTriangle, Eye, EyeOff } from 'lucide-react';
import { mockListings } from '../data/mockData';
import { getCategoryTheme } from '../data/categories';
import { SocialIcon } from './SocialIcon';

export const ListingDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showFullAbout, setShowFullAbout] = useState(false);

  const listing = mockListings.find(l => l.id === id);

  if (!listing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-4">Listing not found</h2>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const categoryTheme = getCategoryTheme(listing.categories[0]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === listing.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? listing.images.length - 1 : prev - 1
    );
  };

  const getLocationString = () => {
    const { country, province, state } = listing.location;
    if (province) return `${province}, ${country}`;
    if (state) return `${state}, ${country}`;
    return country;
  };

  const truncatedAbout = listing.about.length > 200 
    ? listing.about.substring(0, 200) + '...' 
    : listing.about;

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: `url("https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/photo2025-07-3112-17-05-1753989458873-225019963.jpg")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>

      {/* Content */}
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="p-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-white hover:text-yellow-400 transition-colors mb-6"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Directory</span>
          </button>
        </header>

        {/* Main Content */}
        <main className="px-6 pb-12">
          <div className="max-w-4xl mx-auto">
            <div className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
              
              {/* Image Gallery */}
              <div className="relative h-96 bg-gray-800">
                <img
                  src={listing.images[currentImageIndex]}
                  alt={`${listing.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                
                {/* Navigation arrows */}
                {listing.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </>
                )}

                {/* Image counter */}
                <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                  {currentImageIndex + 1} / {listing.images.length}
                </div>

                {/* Verified badge */}
                {listing.verified && (
                  <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-2 rounded-full flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4" />
                    <span className="font-medium">Verified Listing</span>
                  </div>
                )}
              </div>

              {/* Title */}
              <div className="p-8 border-b border-white/20">
                <h1 
                  className="text-3xl md:text-4xl font-bold mb-4"
                  style={{ color: categoryTheme.color }}
                >
                  {listing.title}
                </h1>
                
                {/* Location */}
                <div className="flex items-center space-x-2 text-gray-300 mb-4">
                  <MapPin className="h-5 w-5" />
                  <span className="text-lg">{getLocationString()}</span>
                </div>

                {/* Categories and Tags */}
                <div className="flex flex-wrap gap-2">
                  {listing.categories.map(category => {
                    const theme = getCategoryTheme(category);
                    return (
                      <span
                        key={category}
                        className="px-3 py-1 rounded-full text-sm font-medium border border-white/20"
                        style={{ 
                          backgroundColor: `${theme.color}20`,
                          color: theme.color 
                        }}
                      >
                        {theme.name}
                      </span>
                    );
                  })}
                  {listing.hashtags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/10 text-gray-300 border border-white/20 rounded-full text-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Overview */}
              <div className="p-8 border-b border-white/20">
                <h2 
                  className="text-xl font-bold mb-4"
                  style={{ color: categoryTheme.color }}
                >
                  Overview
                </h2>
                <p className="text-gray-200 leading-relaxed">
                  {listing.description}
                </p>
              </div>

              {/* About Section */}
              <div className="p-8 border-b border-white/20">
                <h2 
                  className="text-xl font-bold mb-4"
                  style={{ color: categoryTheme.color }}
                >
                  About
                </h2>
                <div className="text-gray-200 leading-relaxed">
                  <p>{showFullAbout ? listing.about : truncatedAbout}</p>
                  {listing.about.length > 200 && (
                    <button
                      onClick={() => setShowFullAbout(!showFullAbout)}
                      className="mt-3 flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      {showFullAbout ? (
                        <>
                          <EyeOff className="h-4 w-4" />
                          <span>Show Less</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-4 w-4" />
                          <span>Read More</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Social Links & Contact */}
              <div className="p-8 border-b border-white/20">
                <h2 
                  className="text-xl font-bold mb-4"
                  style={{ color: categoryTheme.color }}
                >
                  Connect & Follow
                </h2>
                
                {/* Social Links */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                  {listing.socialLinks.map((link, index) => (
                    <div key={index} className="relative">
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-3 p-3 bg-navy-800/50 border border-white/20 rounded-lg hover:bg-navy-800/70 transition-colors"
                      >
                        <SocialIcon platform={link.platform} />
                        <span className="font-medium text-white capitalize">
                          {link.platform}
                        </span>
                        <ExternalLink className="h-4 w-4 text-gray-400 ml-auto" />
                      </a>
                      
                      {/* Affiliate disclosure */}
                      {link.isAffiliate && (
                        <div className="mt-2 p-2 bg-yellow-900/50 border border-yellow-500/30 rounded text-xs text-yellow-300 flex items-start space-x-2">
                          <AlertTriangle className="h-3 w-3 mt-0.5 flex-shrink-0" />
                          <span>
                            Affiliate link by{' '}
                            <button className="font-medium underline hover:no-underline">
                              {listing.createdBy.name}
                            </button>
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Email */}
                {listing.email && (
                  <div className="flex items-center space-x-3 p-3 bg-blue-900/30 border border-blue-500/30 rounded-lg">
                    <Mail className="h-5 w-5 text-blue-400" />
                    <a
                      href={`mailto:${listing.email}`}
                      className="font-medium text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      {listing.email}
                    </a>
                  </div>
                )}
              </div>

              {/* Map Location */}
              <div className="p-8 border-b border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <h2 
                    className="text-xl font-bold"
                    style={{ color: categoryTheme.color }}
                  >
                    Location
                  </h2>
                  {listing.location.showOnMap ? (
                    <span className="text-green-400 text-sm flex items-center space-x-1">
                      <CheckCircle className="h-4 w-4" />
                      <span>Shown on map</span>
                    </span>
                  ) : (
                    <span className="text-gray-400 text-sm">Location private</span>
                  )}
                </div>
                
                <div className="bg-navy-800/50 border border-white/20 rounded-lg p-8 text-center">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-300">
                    {listing.location.showOnMap 
                      ? 'Interactive map coming soon' 
                      : 'Location details available upon contact'
                    }
                  </p>
                </div>
              </div>

              {/* Creator Info */}
              <div className="p-8">
                <h2 
                  className="text-xl font-bold mb-4"
                  style={{ color: categoryTheme.color }}
                >
                  Listing Creator
                </h2>
                <div className="flex items-start space-x-4 p-4 bg-navy-800/50 border border-white/20 rounded-lg">
                  <img
                    src={listing.createdBy.avatar}
                    alt={listing.createdBy.name}
                    className="w-16 h-16 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-semibold text-white">
                        {listing.createdBy.name}
                      </h3>
                      {listing.createdBy.verified && (
                        <CheckCircle className="h-5 w-5 text-blue-400" />
                      )}
                    </div>
                    {listing.createdBy.bio && (
                      <p className="text-gray-300 mb-3">{listing.createdBy.bio}</p>
                    )}
                    <button className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors">
                      <User className="h-4 w-4" />
                      <span>View Profile</span>
                    </button>
                  </div>
                </div>
                
                <p className="text-sm text-gray-400 mt-4">
                  This listing was added by{' '}
                  <button className="font-medium text-blue-400 hover:text-blue-300 underline">
                    {listing.createdBy.name}
                  </button>
                  {' '}on {new Date(listing.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
