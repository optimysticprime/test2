import React from 'react';
import { Category } from '../types';

interface SpokeNavigationProps {
  onCategorySelect: (category: Category) => void;
}

export const SpokeNavigation: React.FC<SpokeNavigationProps> = ({ onCategorySelect }) => {
  // True equilateral hexagon calculations - increased by 10%
  const hexRadius = 82.5; // 75 * 1.1 = 82.5
  const hexWidth = hexRadius * 2;
  const hexHeight = hexRadius * Math.sqrt(3); // True equilateral height
  
  // Center hexagon is 25% larger than the new base size
  const centerHexRadius = hexRadius * 1.25;
  const centerHexWidth = centerHexRadius * 2;
  const centerHexHeight = centerHexRadius * Math.sqrt(3);
  
  // Distance from center to center of surrounding hexagons
  // Must be: (centerHexRadius + hexRadius + 10px spacing)
  const distanceFromCenter = centerHexRadius + hexRadius + 10;

  // Perfect equilateral hexagon clip path with horizontal top/bottom
  const hexagonClipPath = 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)';

  // Container center
  const centerX = 400;
  const centerY = 400;

  // Calculate positions for 6 surrounding hexagons (60-degree intervals)
  const surroundingHexagons = [
    { name: 'hOMesteaders' as Category, color: '#059669', angle: -90 }, // Top
    { name: 'Builders' as Category, color: '#DC2626', angle: -30 }, // Top right
    { name: 'Vendors' as Category, color: '#0BFFFF', angle: 30 }, // Bottom right
    { name: 'Info' as Category, color: '#6B7280', angle: 90 }, // Bottom
    { name: 'Healers' as Category, color: '#8B5CF6', angle: 150 }, // Bottom left
    { name: 'Crypto' as Category, color: '#0000D1', angle: -150 }, // Top left
  ];

  const allHexagons = [
    // Center hexagon - nOMads (25% larger)
    { 
      name: 'nOMads' as Category, 
      color: '#FCD34D', 
      x: centerX, 
      y: centerY, 
      width: centerHexWidth,
      height: centerHexHeight,
      isCenter: true 
    },
    // Surrounding hexagons
    ...surroundingHexagons.map(hex => ({
      name: hex.name,
      color: hex.color,
      x: centerX + Math.cos(hex.angle * Math.PI / 180) * distanceFromCenter,
      y: centerY + Math.sin(hex.angle * Math.PI / 180) * distanceFromCenter,
      width: hexWidth,
      height: hexHeight,
      isCenter: false
    }))
  ];

  return (
    <div className="relative w-[800px] h-[800px] mx-auto">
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
            className="absolute inset-0"
            style={{
              clipPath: hexagonClipPath,
              background: '#00ff00',
              width: '100%',
              height: '100%'
            }}
          />
          
          {/* Inner hexagon button */}
          <button
            onClick={() => onCategorySelect(hexagon.name)}
            className={`absolute text-white font-bold font-lato shadow-xl
                       hover:scale-105 transition-all duration-300
                       flex items-center justify-center text-center leading-tight
                       ${hexagon.isCenter ? 'text-2xl' : 'text-lg'}`}
            style={{
              clipPath: hexagonClipPath,
              background: hexagon.color,
              width: 'calc(100% - 8px)',
              height: 'calc(100% - 8px)',
              top: '4px',
              left: '4px'
            }}
          >
            <span className="px-2 text-shadow relative z-10 font-lato font-bold">
              {hexagon.name}
            </span>
          </button>
        </div>
      ))}
    </div>
  );
};
