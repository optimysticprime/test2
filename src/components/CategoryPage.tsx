import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getCategoryTheme } from '../data/categories';
import { GlobalHeader } from './GlobalHeader';

interface CategoryPageProps {
  category: string;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ category }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const categoryTheme = getCategoryTheme(category);

  const handleBack = () => {
    navigate('/');
  };

  const handleViewDirectory = () => {
    navigate(`/directory/${category}`);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Implement search logic here if needed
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
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      {/* Global Header - Consistent across all pages */}
      <GlobalHeader onSearch={handleSearch} currentCategory={category} />

      {/* Content */}
      <div className="relative z-10 min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center px-4">
        {/* Back button */}
        <button
          onClick={handleBack}
          className="absolute top-8 left-8 flex items-center space-x-2 text-white hover:text-yellow-400 transition-colors footprints-cursor"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Home</span>
        </button>

        {/* Category content */}
        <div className="text-center">
          <h1 
            className="text-6xl md:text-8xl font-bold mb-8 text-shadow-lg"
            style={{ color: categoryTheme.color }}
          >
            {categoryTheme.name}
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-12 text-shadow max-w-2xl">
            Discover amazing {categoryTheme.name.toLowerCase()} in our community directory
          </p>

          <button
            onClick={handleViewDirectory}
            className="px-8 py-4 text-xl font-bold text-white rounded-full hover:scale-105 transition-all duration-300 shadow-lg footprints-cursor"
            style={{ backgroundColor: categoryTheme.color }}
          >
            View {categoryTheme.name} Directory
          </button>
        </div>
      </div>
    </div>
  );
};
