import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlobalHeader } from './GlobalHeader';

export const CryptoSubcategoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleSubcategoryClick = (subcategory: string) => {
    navigate(`/crypto/${subcategory}`);
  };

  const handleBackClick = () => {
    navigate('/');
  };

  const cryptoSubcategories = [
    {
      key: 'on-xrpl',
      name: 'XRP',
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/on-xrpl-700-x-350-1754195548769-433020326.png'
    },
    {
      key: 'xdc',
      name: 'XDC',
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/on-xdc-700-x-350-1-1754535079164-38362577.png'
    },
    {
      key: 'xlm',
      name: 'XLM',
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/on-stellar-700-x-350-1-1754537692302-778144839.png'
    },
    {
      key: 'thor',
      name: 'THOR',
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/thorchain-thor-logo-1754533476088-1003090.png'
    },
    {
      key: 'hedera',
      name: 'HEDERA',
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/on-hedera-700-x-350-1754538073960-863114944.png'
    },
    {
      key: 'constellation',
      name: 'CONSTELLATION',
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/constellation-700-x-350-1754537366100-243355412.png'
    }
  ];

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat font-lato relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('https://images.pexels.com/photos/1666021/pexels-photo-1666021.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`
      }}
    >
      {/* Global Header */}
      <GlobalHeader onSearch={handleSearch} />

      {/* Content */}
      <div className="relative z-10 px-4 pt-24 pb-8">
        {/* Back Button */}
        <button
          onClick={handleBackClick}
          className="mb-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors shadow-lg"
        >
          ← Back to Home
        </button>

        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Crypto Communities
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Blockchain networks and cryptocurrency ecosystems
          </p>
        </div>

        {/* Improved Single Column Layout */}
        <div className="max-w-2xl mx-auto space-y-6">
          {cryptoSubcategories.map((subcategory) => (
            <button
              key={subcategory.key}
              onClick={() => handleSubcategoryClick(subcategory.key)}
              className="w-full group block overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] bg-white/5 backdrop-blur-sm border border-white/10"
            >
              <div className="relative h-32 md:h-40 flex items-center justify-center p-4">
                <img
                  src={subcategory.image}
                  alt={subcategory.name}
                  className="max-w-full max-h-full object-contain"
                  style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-lg md:text-xl" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                    {subcategory.name}
                  </h3>
                </div>

                <div className="absolute inset-0 bg-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </button>
          ))}
        </div>

        {/* Footer text */}
        <div className="text-center mt-12">
          <p className="text-gray-300 text-lg">
            Click any blockchain to explore its community
          </p>
        </div>
      </div>
    </div>
  );
};
