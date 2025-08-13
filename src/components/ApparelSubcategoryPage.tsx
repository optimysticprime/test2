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

export const ApparelSubcategoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddListingForm, setShowAddListingForm] = useState(false);

  const breadcrumbItems = [
    { label: 'hOMe', path: '/' },
    { label: 'vendors', path: '/vendors' },
    { label: 'apparel', path: '/vendors/apparel' }
  ];

  const subcategories: SubcategoryItem[] = [
    {
      name: 'accessories',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-accessories'
    },
    {
      name: 'ethically sourced',
      image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-ethically-sourced'
    },
    {
      name: 'good vibes',
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-good-vibes'
    },
    {
      name: 'handmade',
      image: 'https://images.pexels.com/photos/1452860/pexels-photo-1452860.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-handmade'
    },
    {
      name: 'innovative',
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-innovative'
    },
    {
      name: 'leather',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-leather'
    },
    {
      name: 'natural fabrics',
      image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-natural-fabrics'
    },
    {
      name: 'outdoor centric',
      image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-outdoor-centric'
    },
    {
      name: 'jewelry',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-jewelry'
    },
    {
      name: 'swimwear',
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-swimwear'
    },
    {
      name: 'footwear',
      image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-footwear'
    },
    {
      name: 'whimsical',
      image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-whimsical'
    },
    {
      name: 'socks',
      image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-socks'
    },
    {
      name: 'other',
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/apparel-other'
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

      <GlobalHeader onSearch={handleSearch} currentCategory="vendors" />

      <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col">
        <header className="p-8">
          <Breadcrumb items={breadcrumbItems} />

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 mb-6 shadow-2xl">
              <span className="text-lg font-bold text-white">👕</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-white mb-4 tracking-wide text-shadow-lg">
              Apparel
            </h1>
            <p className="text-base md:text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed text-shadow">
              Clothing and accessories designed for the nomadic lifestyle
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
                      background: '#00ff00',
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
            className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300 shadow-lg hover:shadow-xl"
          >
            + Add Your Apparel Listing
          </button>
        </div>

        <footer className="p-8 text-center">
          <p className="text-gray-300 text-xs md:text-sm text-shadow">
            Sustainable fashion • Outdoor gear • Handmade clothing • Nomad-friendly apparel
          </p>
        </footer>
      </div>

      <AddListingForm
        isOpen={showAddListingForm}
        onClose={() => setShowAddListingForm(false)}
        selectedCategory="apparel"
      />
    </div>
  );
};
