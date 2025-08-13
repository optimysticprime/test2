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

export const UsedVehiclesSubcategoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddListingForm, setShowAddListingForm] = useState(false);

  const breadcrumbItems = [
    { label: 'hOMe', path: '/' },
    { label: 'vendors', path: '/vendors' },
    { label: 'used vehicles', path: '/vendors/used-vehicles' }
  ];

  const subcategories: SubcategoryItem[] = [
    {
      name: 'vans',
      image: 'https://images.pexels.com/photos/1319839/pexels-photo-1319839.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/used-vehicles-vans'
    },
    {
      name: 'buses',
      image: 'https://images.pexels.com/photos/1319839/pexels-photo-1319839.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/used-vehicles-buses'
    },
    {
      name: 'rvs',
      image: 'https://images.pexels.com/photos/1319839/pexels-photo-1319839.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/used-vehicles-rvs'
    },
    {
      name: 'trucks',
      image: 'https://images.pexels.com/photos/1319839/pexels-photo-1319839.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/used-vehicles-trucks'
    },
    {
      name: 'boats',
      image: 'https://images.pexels.com/photos/1319839/pexels-photo-1319839.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/used-vehicles-boats'
    },
    {
      name: 'other',
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/used-vehicles-other'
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
    <div className="min-h-screen relative font-lato footprints-cursor">
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>

      <GlobalHeader onSearch={handleSearch} currentCategory="vendors" />

      <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col">
        <header className="p-8">
          <Breadcrumb items={breadcrumbItems} />
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-serif text-white mb-4">
              Used Vehicles
            </h1>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center p-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-7xl mx-auto">
            {subcategories.map((subcategory, index) => (
              <div key={index} className="flex flex-col items-center">
                <button
                  onClick={() => handleSubcategoryClick(subcategory)}
                  className="relative group mb-4"
                >
                  <div
                    className="w-20 h-20 md:w-24 md:h-24"
                    style={{
                      clipPath: hexagonClipPath,
                      background: 'linear-gradient(135deg, #14B8A6, #0D9488)',
                    }}
                  />
                </button>
                <h3 className="text-white text-xs font-bold text-center">
                  {subcategory.name}
                </h3>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center pb-8">
          <button
            onClick={handleAddListing}
            className="bg-gradient-to-r from-teal-500 to-teal-600 text-white font-bold py-3 px-8 rounded-full"
          >
            + Add Your Vehicle Listing
          </button>
        </div>
      </div>

      <AddListingForm
        isOpen={showAddListingForm}
        onClose={() => setShowAddListingForm(false)}
        selectedCategory="used-vehicles"
      />
    </div>
  );
};
