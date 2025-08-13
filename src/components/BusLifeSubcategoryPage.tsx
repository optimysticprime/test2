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

export const BusLifeSubcategoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddListingForm, setShowAddListingForm] = useState(false);

  const breadcrumbItems = [
    { label: 'hOMe', path: '/' },
    { label: 'nOMads', path: '/nomads' },
    { label: 'bus life', path: '/nomads/bus-life' }
  ];

  const subcategories: SubcategoryItem[] = [
    {
      name: 'Full Size Dog Nose',
      image: 'https://images.pexels.com/photos/1319515/pexels-photo-1319515.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/full-size-dog-nose'
    },
    {
      name: 'Full Size Flat Nose',
      image: 'https://images.pexels.com/photos/2662816/pexels-photo-2662816.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/full-size-flat-nose'
    },
    {
      name: 'Mid Size Dog Nose',
      image: 'https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/mid-size-dog-nose'
    },
    {
      name: 'Midsize Flat Nose',
      image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/midsize-flat-nose'
    },
    {
      name: 'Mid Size Flat Nose',
      image: 'https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/mid-size-flat-nose'
    },
    {
      name: 'Small Size Dog Nose',
      image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/small-size-dog-nose'
    },
    {
      name: 'Short Bus',
      image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/short-bus'
    },
    {
      name: 'Vintage',
      image: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/vintage'
    },
    {
      name: 'Skoolies',
      image: 'https://images.pexels.com/photos/2662816/pexels-photo-2662816.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/skoolies'
    },
    {
      name: 'Other',
      image: 'https://images.pexels.com/photos/906982/pexels-photo-906982.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/other'
    },
    {
      name: 'Dreamers/Future Owners',
      image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/dreamers-future-owners'
    },
    {
      name: 'Bus Stories',
      image: 'https://images.pexels.com/photos/1319515/pexels-photo-1319515.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/bus-stories'
    },
    {
      name: 'Accessible',
      image: 'https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/accessible'
    },
    {
      name: 'Unique',
      image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/unique'
    },
    {
      name: 'Converted',
      image: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/converted'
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
      <GlobalHeader onSearch={handleSearch} currentCategory="bus-life" />

      {/* Content */}
      <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col">
        {/* Header */}
        <header className="p-8">
          {/* Breadcrumb Navigation */}
          <Breadcrumb items={breadcrumbItems} />

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 mb-6 shadow-2xl">
              <span className="text-lg font-bold text-white">BUS</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-white mb-4 tracking-wide text-shadow-lg">
              Bus Life
            </h1>
            <p className="text-base md:text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed text-shadow">
              Discover your perfect bus conversion style and connect with the bus life community
            </p>
          </div>
        </header>

        {/* Hexagon Grid */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="grid grid-cols-3 md:grid-cols-5 gap-8 max-w-7xl mx-auto">
            {subcategories.map((subcategory, index) => (
              <div key={index} className="flex flex-col items-center">
                {/* Hexagon with Image */}
                <button
                  onClick={() => handleSubcategoryClick(subcategory)}
                  className="relative group mb-4 footprints-cursor"
                >
                  {/* Green border hexagon */}
                  <div
                    className="w-24 h-24 md:w-28 md:h-28"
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
                <h3 className="text-white text-xs md:text-sm font-lato font-bold text-center text-shadow max-w-20 md:max-w-24 leading-tight">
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
            + Add Your Bus Life Listing
          </button>
        </div>

        {/* Footer */}
        <footer className="p-8 text-center">
          <p className="text-gray-300 text-xs md:text-sm text-shadow">
            Bus conversions • Live your mobile adventure
          </p>
        </footer>
      </div>

      {/* Add Listing Form */}
      <AddListingForm
        isOpen={showAddListingForm}
        onClose={() => setShowAddListingForm(false)}
        selectedCategory="bus-life"
      />
    </div>
  );
};
