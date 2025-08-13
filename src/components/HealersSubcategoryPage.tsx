import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlobalHeader } from './GlobalHeader';
import { Breadcrumb } from './Breadcrumb';
import { AddListingForm } from './AddListingForm';

interface SubcategoryItem {
  name: string;
  image: string;
  route: string;
}

export const HealersSubcategoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddListingForm, setShowAddListingForm] = useState(false);

  const breadcrumbItems = [
    { label: 'hOMe', path: '/' },
    { label: 'healers', path: '/healers' }
  ];

  const subcategories: SubcategoryItem[] = [
    {
      name: 'acupuncture',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/acupuncture'
    },
    {
      name: 'allopathic doctors',
      image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/allopathic-doctors'
    },
    {
      name: 'ancestral healing',
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/ancestral-healing'
    },
    {
      name: 'ayurvedic medicine',
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/ayurvedic-medicine'
    },
    {
      name: 'bowen therapy',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/bowen-therapy'
    },
    {
      name: 'chinese medicine',
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/chinese-medicine'
    },
    {
      name: 'coaching health and wellness',
      image: 'https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/coaching-health-wellness'
    },
    {
      name: 'dentists',
      image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/dentists'
    },
    {
      name: 'doulas/midwives',
      image: 'https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/doulas-midwives'
    },
    {
      name: 'energy healing',
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/energy-healing'
    },
    {
      name: 'home care/private nursing',
      image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/home-care-private-nursing'
    },
    {
      name: 'massage therapy',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/massage-therapy'
    },
    {
      name: 'naturopathic doctors',
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/naturopathic-doctors'
    },
    {
      name: 'registered nurses',
      image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/registered-nurses'
    },
    {
      name: 'shamen',
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/shamen'
    },
    {
      name: 'spiritual healing',
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/spiritual-healing'
    },
    {
      name: 'sound healing',
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/sound-healing'
    },
    {
      name: 'talk therapy',
      image: 'https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/talk-therapy'
    },
    {
      name: 'wholistic nutrition',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/wholistic-nutrition'
    },
    {
      name: 'quantum healing',
      image: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/quantum-healing'
    },
    {
      name: 'paramedic',
      image: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/paramedic'
    },
    {
      name: 'networks',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/healers-networks'
    },
    {
      name: 'other',
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/other-healers'
    }
  ];

  const handleSubcategoryClick = (subcategory: SubcategoryItem) => {
    navigate(subcategory.route);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleAddListing = () => {
    setShowAddListingForm(true);
  };

  const hexagonClipPath = 'polygon(50% 0%, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%)';

  // Golden Metatron's Cube SVG pattern
  const MetatronsCube = () => (
    <svg 
      className="absolute inset-0 w-full h-full opacity-20" 
      viewBox="0 0 200 200" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="50%" stopColor="#FFA500" />
          <stop offset="100%" stopColor="#FF8C00" />
        </linearGradient>
      </defs>
      
      {/* Outer hexagon */}
      <polygon 
        points="100,20 150,50 150,110 100,140 50,110 50,50" 
        fill="none" 
        stroke="url(#goldGradient)" 
        strokeWidth="2"
      />
      
      {/* Inner hexagon */}
      <polygon 
        points="100,40 130,60 130,100 100,120 70,100 70,60" 
        fill="none" 
        stroke="url(#goldGradient)" 
        strokeWidth="1.5"
      />
      
      {/* Center hexagon */}
      <polygon 
        points="100,60 115,70 115,90 100,100 85,90 85,70" 
        fill="none" 
        stroke="url(#goldGradient)" 
        strokeWidth="1"
      />
      
      {/* Connecting lines forming the cube structure */}
      <line x1="100" y1="20" x2="100" y2="140" stroke="url(#goldGradient)" strokeWidth="1" />
      <line x1="50" y1="50" x2="150" y2="110" stroke="url(#goldGradient)" strokeWidth="1" />
      <line x1="50" y1="110" x2="150" y2="50" stroke="url(#goldGradient)" strokeWidth="1" />
      
      {/* Inner connecting lines */}
      <line x1="70" y1="60" x2="130" y2="100" stroke="url(#goldGradient)" strokeWidth="0.8" />
      <line x1="70" y1="100" x2="130" y2="60" stroke="url(#goldGradient)" strokeWidth="0.8" />
      <line x1="100" y1="40" x2="100" y2="120" stroke="url(#goldGradient)" strokeWidth="0.8" />
      
      {/* Sacred geometry circles */}
      <circle cx="100" cy="80" r="30" fill="none" stroke="url(#goldGradient)" strokeWidth="0.5" opacity="0.6" />
      <circle cx="100" cy="80" r="20" fill="none" stroke="url(#goldGradient)" strokeWidth="0.5" opacity="0.4" />
      <circle cx="100" cy="80" r="10" fill="none" stroke="url(#goldGradient)" strokeWidth="0.5" opacity="0.3" />
    </svg>
  );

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
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>

      <GlobalHeader onSearch={handleSearch} currentCategory="healers" />

      <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col">
        <header className="p-8">
          <Breadcrumb items={breadcrumbItems} />

          <div className="text-center relative">
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-violet-500 to-violet-600 mb-6 shadow-2xl relative overflow-hidden">
              <MetatronsCube />
              <span className="text-2xl font-bold text-white relative z-10">✨</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-white mb-4 tracking-wide text-shadow-lg relative">
              Healers
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-64 h-16 opacity-10">
                  <MetatronsCube />
                </div>
              </div>
            </h1>
            <p className="text-base md:text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed text-shadow">
              Connect with holistic healers and wellness practitioners on the road
            </p>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-7xl mx-auto">
            {subcategories.map((subcategory, index) => (
              <div key={index} className="flex flex-col items-center">
                <button
                  onClick={() => handleSubcategoryClick(subcategory)}
                  className="relative group mb-4 footprints-cursor"
                >
                  <div
                    className="w-20 h-20 md:w-24 md:h-24"
                    style={{
                      clipPath: hexagonClipPath,
                      background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
                    }}
                  />
                  
                  <div
                    className="absolute top-1 left-1 group-hover:scale-105 transition-transform duration-300"
                    style={{
                      clipPath: hexagonClipPath,
                      backgroundImage: `url('${subcategory.image}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      width: 'calc(100% - 8px)',
                      height: 'calc(100% - 8px)',
                    }}
                  />
                </button>

                <h3 className="text-white text-xs font-lato font-bold text-center text-shadow max-w-16 md:max-w-20 leading-tight">
                  {subcategory.name}
                </h3>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center pb-8">
          <button
            onClick={handleAddListing}
            className="bg-gradient-to-r from-violet-500 to-violet-600 hover:from-violet-600 hover:to-violet-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            + Add Your Healer Listing
          </button>
        </div>

        <footer className="p-8 text-center">
          <p className="text-gray-300 text-xs md:text-sm text-shadow">
            Holistic healing • Wellness • Alternative medicine • Mobile practitioners
          </p>
        </footer>
      </div>

      <AddListingForm
        isOpen={showAddListingForm}
        onClose={() => setShowAddListingForm(false)}
        selectedCategory="healers"
      />
    </div>
  );
};
