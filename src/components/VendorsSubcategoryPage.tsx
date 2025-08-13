import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlobalHeader } from './GlobalHeader';
import { Breadcrumb } from './Breadcrumb';
import { AddListingForm } from './AddListingForm';

interface SubcategoryItem {
  name: string;
  image: string;
  route: string;
  hasSubcategories?: boolean;
}

export const VendorsSubcategoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddListingForm, setShowAddListingForm] = useState(false);

  const breadcrumbItems = [
    { label: 'hOMe', path: '/' },
    { label: 'vendors', path: '/vendors' }
  ];

  const subcategories: SubcategoryItem[] = [
    {
      name: 'apparel',
      image: 'https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/apparel',
      hasSubcategories: true
    },
    {
      name: 'appliances',
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/appliances',
      hasSubcategories: true
    },
    {
      name: 'bathroom',
      image: 'https://images.pexels.com/photos/6585759/pexels-photo-6585759.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/bathroom',
      hasSubcategories: true
    },
    {
      name: 'bedroom',
      image: 'https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/bedroom',
      hasSubcategories: true
    },
    {
      name: 'boutiques',
      image: 'https://images.pexels.com/photos/1884581/pexels-photo-1884581.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/boutiques'
    },
    {
      name: 'BUS-inesses',
      image: 'https://images.pexels.com/photos/2662816/pexels-photo-2662816.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/bus-inesses'
    },
    {
      name: 'camping gear',
      image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/camping-gear',
      hasSubcategories: true
    },
    {
      name: 'children',
      image: 'https://images.pexels.com/photos/1648377/pexels-photo-1648377.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/children',
      hasSubcategories: true
    },
    {
      name: 'cleaning',
      image: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/cleaning',
      hasSubcategories: true
    },
    {
      name: 'decor',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/decor',
      hasSubcategories: true
    },
    {
      name: 'entertainment',
      image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/entertainment',
      hasSubcategories: true
    },
    {
      name: 'food/drink',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/food-drink',
      hasSubcategories: true
    },
    {
      name: 'flooring',
      image: 'https://images.pexels.com/photos/6474471/pexels-photo-6474471.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/flooring',
      hasSubcategories: true
    },
    {
      name: 'gardening',
      image: 'https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/gardening',
      hasSubcategories: true
    },
    {
      name: 'hand made',
      image: 'https://images.pexels.com/photos/1452860/pexels-photo-1452860.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/hand-made',
      hasSubcategories: true
    },
    {
      name: 'hobbies',
      image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/hobbies',
      hasSubcategories: true
    },
    {
      name: 'kitchen',
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/kitchen',
      hasSubcategories: true
    },
    {
      name: 'lighting',
      image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/lighting',
      hasSubcategories: true
    },
    {
      name: 'marine supplies',
      image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/marine-supplies',
      hasSubcategories: true
    },
    {
      name: 'metaphysical',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/metaphysical',
      hasSubcategories: true
    },
    {
      name: 'network marketing',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/network-marketing',
      hasSubcategories: true
    },
    {
      name: 'pets',
      image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/pets',
      hasSubcategories: true
    },
    {
      name: 'power',
      image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/power',
      hasSubcategories: true
    },
    {
      name: 'self care',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/self-care',
      hasSubcategories: true
    },
    {
      name: 'services',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/services',
      hasSubcategories: true
    },
    {
      name: 'survivalist',
      image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/survivalist',
      hasSubcategories: true
    },
    {
      name: 'technology',
      image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/technology',
      hasSubcategories: true
    },
    {
      name: 'tiny home trailers',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/tiny-home-trailers',
      hasSubcategories: true
    },
    {
      name: 'towing',
      image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/towing',
      hasSubcategories: true
    },
    {
      name: 'used vehicles',
      image: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/used-vehicles',
      hasSubcategories: true
    },
    {
      name: 'vanity',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/vanity',
      hasSubcategories: true
    },
    {
      name: 'water',
      image: 'https://images.pexels.com/photos/8005394/pexels-photo-8005394.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/water',
      hasSubcategories: true
    },
    {
      name: 'well-being',
      image: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/vendors/well-being',
      hasSubcategories: true
    },
    {
      name: 'other',
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/other-vendors'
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
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-teal-600 mb-6 shadow-2xl">
              <span className="text-lg font-bold text-white">🛒</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-white mb-4 tracking-wide text-shadow-lg">
              Vendors
            </h1>
            <p className="text-base md:text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed text-shadow">
              Discover products and services from vendors who understand the nomadic lifestyle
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
                      background: 'linear-gradient(135deg, #14B8A6, #0D9488)',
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
                  
                  {subcategory.hasSubcategories && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-teal-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">+</span>
                    </div>
                  )}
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
            className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            + Add Your Vendor Listing
          </button>
        </div>

        <footer className="p-8 text-center">
          <p className="text-gray-300 text-xs md:text-sm text-shadow">
            Products • Services • Nomadic lifestyle vendors • Mobile-friendly businesses
          </p>
        </footer>
      </div>

      <AddListingForm
        isOpen={showAddListingForm}
        onClose={() => setShowAddListingForm(false)}
        selectedCategory="vendors"
      />
    </div>
  );
};
