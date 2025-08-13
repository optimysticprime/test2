import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlobalHeader } from './GlobalHeader';
import { Breadcrumb } from './Breadcrumb';
import { AddListingForm } from './AddListingForm';

export const HomesteadersPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddListingForm, setShowAddListingForm] = useState(false);

  const breadcrumbItems = [
    { label: 'hOMe', path: '/' },
    { label: 'hOMesteaders', path: '/homesteaders' }
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleAddListing = () => {
    setShowAddListingForm(true);
  };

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

      <GlobalHeader onSearch={handleSearch} currentCategory="homesteaders" />

      <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col">
        <header className="p-8">
          <Breadcrumb items={breadcrumbItems} />

          <div className="text-center">
            <div 
              className="inline-flex items-center justify-center w-32 h-32 rounded-full mb-6 shadow-2xl overflow-hidden"
              style={{
                backgroundImage: `url('https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/designer-2024-04-15t023554103-1754196014952-262248783.png')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
            </div>
            <h1 className="text-3xl md:text-5xl font-serif text-white mb-4 tracking-wide text-shadow-lg">
              hOMesteaders
            </h1>
            <p className="text-base md:text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed text-shadow">
              Self-sufficient living • Sustainable farming • Off-grid communities • Rural homesteading
            </p>
          </div>
        </header>

        <div className="flex-1 flex items-center justify-center p-8">
          <div 
            className="max-w-4xl mx-auto rounded-2xl shadow-2xl overflow-hidden"
            style={{
              backgroundImage: `url('https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/designer-2024-04-15t023554103-1754196014952-262248783.png')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              height: '400px'
            }}
          >
            <div className="h-full bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end">
              <div className="p-8 text-white">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-shadow-lg">
                  Sustainable Living Communities
                </h2>
                <p className="text-lg text-shadow leading-relaxed">
                  Connect with homesteaders building self-sufficient, sustainable communities across rural landscapes. 
                  From organic farming to renewable energy, discover the art of living in harmony with the land.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center pb-8">
          <button
            onClick={handleAddListing}
            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            + Add Your Homestead Listing
          </button>
        </div>

        <footer className="p-8 text-center">
          <p className="text-gray-300 text-xs md:text-sm text-shadow">
            Sustainable living • Organic farming • Off-grid solutions • Rural communities
          </p>
        </footer>
      </div>

      <AddListingForm
        isOpen={showAddListingForm}
        onClose={() => setShowAddListingForm(false)}
        selectedCategory="homesteaders"
      />
    </div>
  );
};
