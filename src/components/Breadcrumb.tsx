import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  return (
    <nav className="flex items-center space-x-2 text-white mb-8">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <button
            onClick={() => handleNavigate(item.path)}
            className="text-lg hover:text-yellow-400 transition-colors footprints-cursor font-lato"
          >
            {item.label}
          </button>
          {index < items.length - 1 && (
            <ChevronRight className="h-5 w-5 text-gray-400" />
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
