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

export const RVLifeSubcategoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddListingForm, setShowAddListingForm] = useState(false);

  const breadcrumbItems = [
    { label: 'hOMe', path: '/' },
    { label: 'nOMads', path: '/nomads' },
    { label: 'RV life', path: '/nomads/rv-life' }
  ];

  const subcategories: SubcategoryItem[] = [
    {
      name: 'Motorhome',
      image: 'https://images.pexels.com/photos/1319515/pexels-photo-1319515.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/nomads/rv-life/motorhome'
    },
    {
      name: 'Trailer',
      image: 'https://images.pexels.com/photos/2662816/pexels-photo-2662816.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/nomads/rv-life/trailer'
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

  // Perfect equilateral hexagon with equal side lengths
  const hexagonClipPath = 'polygon(50% 0%, 93.3% 25%, 93.3% 75%, 50% 100%, 6.7% 75%, 6.7% 25%)';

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
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>

      {/* Global Header */}
      <GlobalHeader onSearch={handleSearch} currentCategory="rv-life" />

      {/* Content */}
      <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col">
        {/* Header */}
        <header className="p-8">
          {/* Breadcrumb Navigation */}
          <Breadcrumb items={breadcrumbItems} />

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 mb-6 shadow-2xl">
              <span className="text-lg font-bold text-white">RV</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-white mb-4 tracking-wide text-shadow-lg">
              RV Life
            </h1>
            <p className="text-base md:text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed text-shadow">
              Choose your RV adventure style - motorhome or trailer
            </p>
          </div>
        </header>

        {/* Hexagon Grid */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-2xl mx-auto">
            {subcategories.map((subcategory, index) => (
              <div key={index} className="flex flex-col items-center">
                {/* Hexagon with Image */}
                <button
                  onClick={() => handleSubcategoryClick(subcategory)}
                  className="relative group mb-4 footprints-cursor"
                >
                  {/* Green border hexagon */}
                  <div
                    className="w-32 h-32 md:w-40 md:h-40"
                    style={{
                      clipPath: hexagonClipPath,
                      background: '#00ff00',
                    }}
                  />
                  
                  {/* Image hexagon */}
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

                {/* Category Name */}
                <h3 className="text-white text-lg md:text-xl font-lato font-bold text-center text-shadow">
                  {subcategory.name}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Add Listing Button */}
        <div className="flex justify-center pb-8">
          <button
            onClick={handleAddListing}
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-8 rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl"
          >
            + Add Your RV Life Listing
          </button>
        </div>

        {/* Footer */}
        <footer className="p-8 text-center">
          <p className="text-gray-300 text-xs md:text-sm text-shadow">
            RV adventures • Freedom on wheels • Home is where you park it
          </p>
        </footer>
      </div>

      {/* Add Listing Form */}
      <AddListingForm
        isOpen={showAddListingForm}
        onClose={() => setShowAddListingForm(false)}
        selectedCategory="rv-life"
      />
    </div>
  );
};
