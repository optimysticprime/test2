import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlobalHeader } from './GlobalHeader';

export const MainPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleHexagonClick = (path: string) => {
    navigate(path);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Implement search logic here if needed for main page
  };

  // True equilateral hexagon calculations - increased by 10%
  const hexRadius = 66; // 60 * 1.1 = 66
  const hexWidth = hexRadius * 2;
  const hexHeight = hexRadius * Math.sqrt(3);
  
  // Center hexagon is 25% larger
  const centerHexRadius = hexRadius * 1.25;
  const centerHexWidth = centerHexRadius * 2;
  const centerHexHeight = centerHexRadius * Math.sqrt(3);
  
  // Distance from center to center of surrounding hexagons
  const distanceFromCenter = centerHexRadius + hexRadius + 10;

  // Perfect equilateral hexagon clip path
  const hexagonClipPath = 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)';

  // Container center
  const centerX = 275; // Adjusted for larger hexagons
  const centerY = 250; // Adjusted for larger hexagons

  // Calculate positions for 6 surrounding hexagons
  const surroundingHexagons = [
    { 
      name: 'hOMesteaders', 
      path: '/homesteaders', 
      color: '#059669', 
      angle: -90,
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/designer-2024-04-15t023554103-1754196014952-262248783.png'
    },
    { 
      name: 'Builders', 
      path: '/builders', 
      color: '#DC2626', 
      angle: -30,
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/builders-1754532581075-38086007.png'
    },
    { 
      name: 'Vendors', 
      path: '/vendors', 
      color: '#0BFFFF', 
      angle: 30,
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/vendors-1754531840492-254898605.png'
    },
    { 
      name: 'Info', 
      path: '/info', 
      color: '#6B7280', 
      angle: 90,
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/info-1754532846336-956833162.png'
    },
    { 
      name: 'Healers', 
      path: '/healers', 
      color: '#8B5CF6', 
      angle: 150,
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/healers-1754531245334-490553490.png',
      imageStyle: {
        backgroundSize: '140%', // Zoom in to crop white borders
        backgroundPosition: 'center 45%' // Position to show the herbs and mortar/pestle area
      }
    },
    { 
      name: 'Crypto', 
      path: '/crypto', 
      color: '#0000D1', 
      angle: -150,
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/but-metatron-1754531582239-254378312.png'
    },
  ];

  const allHexagons = [
    // Center hexagon with custom nOMads image
    { 
      name: 'nOMads', 
      path: '/nomads',
      color: '#FCD34D', 
      image: 'https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/optimystic-prime-hexagon-horizontal-1754530751280-255175939.png',
      x: centerX, 
      y: centerY, 
      width: centerHexWidth,
      height: centerHexHeight,
      isCenter: true 
    },
    // Surrounding hexagons
    ...surroundingHexagons.map(hex => ({
      name: hex.name,
      path: hex.path,
      color: hex.color,
      image: hex.image,
      imageStyle: hex.imageStyle,
      x: centerX + Math.cos(hex.angle * Math.PI / 180) * distanceFromCenter,
      y: centerY + Math.sin(hex.angle * Math.PI / 180) * distanceFromCenter,
      width: hexWidth,
      height: hexHeight,
      isCenter: false
    }))
  ];

  return (
    <div 
      className="min-h-screen relative font-lato"
      style={{
        backgroundImage: `url("https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/photo2025-07-3112-17-05-1753989458873-225019963.jpg")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Global Header */}
      <GlobalHeader onSearch={handleSearch} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-5rem)] px-4 pt-24">
        {/* Title - Positioned lower from header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 text-shadow-lg">
            Wandering Home
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 text-shadow">
            Find your perfect nomadic community
          </p>
        </div>

        {/* Hexagon Grid with proper geometry - increased by 10% */}
        <div className="relative" style={{ width: '550px', height: '500px' }}>
          {allHexagons.map((hexagon, index) => (
            <div
              key={`${hexagon.name}-${index}`}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ 
                left: `${hexagon.x}px`, 
                top: `${hexagon.y}px`,
                width: `${hexagon.width}px`, 
                height: `${hexagon.height}px`,
              }}
            >
              {/* Outer hexagon for green border */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  clipPath: hexagonClipPath,
                  backgroundColor: '#00FF00'
                }}
              />
              
              {/* Inner hexagon button */}
              <button
                onClick={() => handleHexagonClick(hexagon.path)}
                className="group absolute top-1 left-1"
                style={{
                  width: `calc(100% - 8px)`,
                  height: `calc(100% - 8px)`,
                  clipPath: hexagonClipPath,
                  backgroundColor: hexagon.image ? 'transparent' : hexagon.color,
                  backgroundImage: hexagon.image ? `url('${hexagon.image}')` : 'none',
                  backgroundSize: hexagon.imageStyle?.backgroundSize || 'cover',
                  backgroundPosition: hexagon.imageStyle?.backgroundPosition || 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <span className={`font-bold group-hover:scale-110 transition-transform text-center ${
                  hexagon.isCenter ? 'text-white text-xl text-shadow-lg' : 
                  hexagon.image ? 'text-white text-base text-shadow-lg' : 'text-white text-base'
                }`}>
                  {hexagon.name}
                </span>
              </button>
            </div>
          ))}
        </div>

        {/* Footer text */}
        <div className="text-center mt-12">
          <p className="text-gray-300 text-lg">
            Click any category to explore amazing communities
          </p>
        </div>
      </div>
    </div>
  );
};
