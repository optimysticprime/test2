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

export const BuildersSubcategoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddListingForm, setShowAddListingForm] = useState(false);

  const breadcrumbItems = [
    { label: 'hOMe', path: '/' },
    { label: 'builders', path: '/builders' }
  ];

  const subcategories: SubcategoryItem[] = [
    {
      name: 'full builds',
      image: 'https://images.pexels.com/photos/1319515/pexels-photo-1319515.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/full-builds'
    },
    {
      name: 'full conversions',
      image: 'https://images.pexels.com/photos/2662816/pexels-photo-2662816.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/full-conversions'
    },
    {
      name: 'carpentry',
      image: 'https://images.pexels.com/photos/5691659/pexels-photo-5691659.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/carpentry'
    },
    {
      name: 'concrete/hempcrete',
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/concrete-hempcrete'
    },
    {
      name: 'design',
      image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/design'
    },
    {
      name: 'gas installation',
      image: 'https://images.pexels.com/photos/8005394/pexels-photo-8005394.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/gas-installation'
    },
    {
      name: 'hauling/towing',
      image: 'https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/hauling-towing'
    },
    {
      name: 'HVAC',
      image: 'https://images.pexels.com/photos/8005394/pexels-photo-8005394.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/hvac'
    },
    {
      name: 'insulating',
      image: 'https://images.pexels.com/photos/5691659/pexels-photo-5691659.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/insulating'
    },
    {
      name: 'kitchen builds',
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/kitchen-builds'
    },
    {
      name: 'landscaping',
      image: 'https://images.pexels.com/photos/1118448/pexels-photo-1118448.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/landscaping'
    },
    {
      name: 'mechanics',
      image: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/mechanics'
    },
    {
      name: 'painting',
      image: 'https://images.pexels.com/photos/1669799/pexels-photo-1669799.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/painting'
    },
    {
      name: 'plumbing',
      image: 'https://images.pexels.com/photos/8005394/pexels-photo-8005394.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/plumbing'
    },
    {
      name: 'roofing',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/roofing'
    },
    {
      name: 'electricians',
      image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/electricians'
    },
    {
      name: 'tiling',
      image: 'https://images.pexels.com/photos/6474471/pexels-photo-6474471.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/tiling'
    },
    {
      name: 'tiny house shells',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/tiny-house-shells'
    },
    {
      name: 'tiny house trailers',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/tiny-house-trailers'
    },
    {
      name: 'welding/roof raise',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/welding-roof-raise'
    },
    {
      name: 'windows/glass',
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/windows-glass'
    },
    {
      name: 'solar/electrical systems',
      image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/solar-electrical-systems'
    },
    {
      name: 'upholstery/interior fabric',
      image: 'https://images.pexels.com/photos/6585759/pexels-photo-6585759.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/upholstery-interior-fabric'
    },
    {
      name: 'flooring',
      image: 'https://images.pexels.com/photos/6474471/pexels-photo-6474471.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/flooring'
    },
    {
      name: 'water systems',
      image: 'https://images.pexels.com/photos/8005394/pexels-photo-8005394.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/water-systems'
    },
    {
      name: 'structural engineering',
      image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/structural-engineering'
    },
    {
      name: 'mobile services',
      image: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/mobile-services'
    },
    {
      name: 'permits/inspections',
      image: 'https://images.pexels.com/photos/7579831/pexels-photo-7579831.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/permits-inspections'
    },
    {
      name: 'custom fabrication',
      image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/custom-fabrication'
    },
    {
      name: 'appliance installation',
      image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/appliance-installation'
    },
    {
      name: 'waste management systems',
      image: 'https://images.pexels.com/photos/8005394/pexels-photo-8005394.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/waste-management-systems'
    },
    {
      name: 'other',
      image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=400',
      route: '/directory/other-builders'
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

      <GlobalHeader onSearch={handleSearch} currentCategory="builders" />

      <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col">
        <header className="p-8">
          <Breadcrumb items={breadcrumbItems} />

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-red-600 to-amber-700 mb-6 shadow-2xl">
              <span className="text-lg font-bold text-white">🔨</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-white mb-4 tracking-wide text-shadow-lg">
              Builders
            </h1>
            <p className="text-base md:text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed text-shadow">
              Connect with skilled tradespeople and builders specializing in nomadic vehicle conversions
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
                      background: 'linear-gradient(135deg, #DC2626, #B45309)',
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
            className="bg-gradient-to-r from-red-600 to-amber-700 hover:from-red-700 hover:to-amber-800 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            + Add Your Builder Listing
          </button>
        </div>

        <footer className="p-8 text-center">
          <p className="text-gray-300 text-xs md:text-sm text-shadow">
            Skilled trades • Van conversions • Tiny home builds • Mobile living construction
          </p>
        </footer>
      </div>

      <AddListingForm
        isOpen={showAddListingForm}
        onClose={() => setShowAddListingForm(false)}
        selectedCategory="builders"
      />
    </div>
  );
};
