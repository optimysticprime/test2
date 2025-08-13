import React, { useState } from 'react';
import { X, Upload, Plus, Trash2, AlertCircle, Info, Award, Users, Star, GripVertical } from 'lucide-react';
import { categoryThemes } from '../data/categories';
import { SocialLink } from '../types';

interface AddListingFormProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCategory?: string;
}

interface ImageItem {
  id: string;
  url: string;
  isMain: boolean;
}

interface FormData {
  title: string;
  description: string;
  about: string;
  location: {
    country: string;
    province: string;
    state: string;
    showOnMap: boolean;
  };
  categories: string[];
  hashtags: string[];
  socialLinks: SocialLink[];
  email: string;
  images: ImageItem[];
  vehicle?: {
    make: string;
    model: string;
    year: string;
  };
  ownership: {
    type: 'personal' | 'affiliate' | 'community-found';
    notes?: string;
  };
}

export const AddListingForm: React.FC<AddListingFormProps> = ({ 
  isOpen, 
  onClose, 
  selectedCategory = '' 
}) => {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    about: '',
    location: {
      country: '',
      province: '',
      state: '',
      showOnMap: false
    },
    categories: selectedCategory ? [selectedCategory] : [],
    hashtags: [],
    socialLinks: [],
    email: '',
    images: [],
    vehicle: {
      make: '',
      model: '',
      year: ''
    },
    ownership: {
      type: 'personal',
      notes: ''
    }
  });

  const [newHashtag, setNewHashtag] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newSocialLink, setNewSocialLink] = useState({ platform: '', url: '', isAffiliate: false });
  const [draggedImageIndex, setDraggedImageIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const handleInputChange = (field: string, value: any) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof FormData],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const addHashtag = () => {
    if (newHashtag.trim() && !formData.hashtags.includes(newHashtag.trim())) {
      setFormData(prev => ({
        ...prev,
        hashtags: [...prev.hashtags, newHashtag.trim()]
      }));
      setNewHashtag('');
    }
  };

  const removeHashtag = (hashtag: string) => {
    setFormData(prev => ({
      ...prev,
      hashtags: prev.hashtags.filter(h => h !== hashtag)
    }));
  };

  const addImage = () => {
    if (newImageUrl.trim() && !formData.images.some(img => img.url === newImageUrl.trim())) {
      if (formData.images.length >= 50) {
        alert('Maximum of 50 images allowed per listing');
        return;
      }
      
      const newImage: ImageItem = {
        id: Date.now().toString(),
        url: newImageUrl.trim(),
        isMain: formData.images.length === 0 // First image is automatically main
      };
      
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, newImage]
      }));
      setNewImageUrl('');
    }
  };

  const removeImage = (imageId: string) => {
    setFormData(prev => {
      const updatedImages = prev.images.filter(img => img.id !== imageId);
      
      // If we removed the main image, make the first remaining image the main one
      if (updatedImages.length > 0 && !updatedImages.some(img => img.isMain)) {
        updatedImages[0].isMain = true;
      }
      
      return {
        ...prev,
        images: updatedImages
      };
    });
  };

  const setMainImage = (imageId: string) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.map(img => ({
        ...img,
        isMain: img.id === imageId
      }))
    }));
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedImageIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    
    if (draggedImageIndex === null || draggedImageIndex === dropIndex) {
      setDraggedImageIndex(null);
      return;
    }

    setFormData(prev => {
      const newImages = [...prev.images];
      const draggedImage = newImages[draggedImageIndex];
      
      // Remove the dragged image
      newImages.splice(draggedImageIndex, 1);
      
      // Insert at new position
      const adjustedDropIndex = draggedImageIndex < dropIndex ? dropIndex - 1 : dropIndex;
      newImages.splice(adjustedDropIndex, 0, draggedImage);
      
      return {
        ...prev,
        images: newImages
      };
    });
    
    setDraggedImageIndex(null);
  };

  const addSocialLink = () => {
    if (newSocialLink.platform.trim() && newSocialLink.url.trim()) {
      setFormData(prev => ({
        ...prev,
        socialLinks: [...prev.socialLinks, { ...newSocialLink }]
      }));
      setNewSocialLink({ platform: '', url: '', isAffiliate: false });
    }
  };

  const removeSocialLink = (index: number) => {
    setFormData(prev => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((_, i) => i !== index)
    }));
  };

  const toggleCategory = (category: string) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Auto-generate vehicle hashtags if vehicle info is provided
    const vehicleHashtags: string[] = [];
    if (formData.vehicle?.make?.trim()) {
      vehicleHashtags.push(formData.vehicle.make.trim().toLowerCase());
    }
    if (formData.vehicle?.model?.trim()) {
      vehicleHashtags.push(formData.vehicle.model.trim().toLowerCase().replace(/\s+/g, '-'));
    }
    if (formData.vehicle?.year?.trim()) {
      vehicleHashtags.push(formData.vehicle.year.trim());
    }
    
    // Combine existing hashtags with vehicle hashtags
    const allHashtags = [...new Set([...formData.hashtags, ...vehicleHashtags])];
    
    const submissionData = {
      ...formData,
      hashtags: allHashtags,
      images: formData.images.map(img => img.url), // Convert to simple string array for backend
      mainImageIndex: formData.images.findIndex(img => img.isMain),
      ownership: {
        ...formData.ownership,
        originalListingAgent: {
          id: 'current-user-id', // This would come from auth context
          name: 'Current User', // This would come from auth context
          email: 'user@example.com', // This would come from auth context
          createdAt: new Date().toISOString()
        },
        affiliateCredit: {
          bonusTokensEarned: 0,
          totalReferrals: 0,
          lifetimeValue: 0
        }
      }
    };
    
    console.log('Form submitted:', submissionData);
    
    let successMessage = 'Listing created successfully!';
    if (formData.ownership.type === 'community-found') {
      successMessage += ' This listing can be claimed by the business owner through listing@wanderingfootprint.org. You will receive affiliate credit as the original listing agent.';
    } else if (formData.ownership.type === 'affiliate') {
      successMessage += ' You will earn bonus tokens and future marketplace revenue share as an affiliate partner.';
    }
    
    if (vehicleHashtags.length > 0) {
      successMessage += ' Vehicle tags have been automatically added to your hashtags.';
    }
    
    if (formData.images.length > 1) {
      successMessage += ` Your ${formData.images.length} images have been uploaded with your selected main image.`;
    }
    
    alert(successMessage);
    onClose();
  };

  const primaryCategory = formData.categories[0] || selectedCategory;
  const categoryTheme = categoryThemes[primaryCategory] || categoryThemes['other'];

  // Check if current category should show vehicle fields
  const showVehicleFields = formData.categories.some(cat => 
    ['skoolies', 'van-life', 'bus-life', 'accessible', 'box-wagon', 'ambulance', 'car', 
     'delivery-truck', 'full-size-van', 'mini-van', 'panel-van', 'vw', 'unique',
     'full-size-dog-nose', 'full-size-flat-nose', 'mid-size-dog-nose', 'midsize-flat-nose',
     'mid-size-flat-nose', 'small-size-dog-nose', 'short-bus', 'vintage'].includes(cat)
  );

  const ownershipTypes = [
    {
      type: 'personal' as const,
      title: 'Personal Listing',
      description: 'This is my own business, property, or service',
      icon: Users,
      color: '#10B981',
      benefits: ['Full control over listing', 'Future marketplace revenue share', 'Direct customer contact']
    },
    {
      type: 'affiliate' as const,
      title: 'Affiliate Listing',
      description: 'I have a partnership or affiliate relationship with this business',
      icon: Award,
      color: '#F59E0B',
      benefits: ['Enhanced marketplace revenue share', 'Bonus tokens for referrals', 'Commission on sales']
    },
    {
      type: 'community-found' as const,
      title: 'Community Discovery',
      description: 'I found this business and think the community would love it',
      icon: Info,
      color: '#3B82F6',
      benefits: ['Marketplace revenue share', 'Bonus tokens as original agent', 'Can be claimed by business owner']
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-navy-900/95 backdrop-blur-sm border border-white/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-navy-900/95 backdrop-blur-sm border-b border-white/20 p-6 flex items-center justify-between">
          <h2 
            className="text-2xl font-bold"
            style={{ color: categoryTheme.color }}
          >
            Add New Listing
          </h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-300 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-8">
          {/* Listing Ownership Type */}
          <section>
            <h3 
              className="text-xl font-semibold mb-4"
              style={{ color: categoryTheme.color }}
            >
              Listing Ownership Type
            </h3>
            
            <div className="space-y-4">
              {ownershipTypes.map((ownershipType) => {
                const Icon = ownershipType.icon;
                const isSelected = formData.ownership.type === ownershipType.type;
                
                return (
                  <div
                    key={ownershipType.type}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      isSelected
                        ? 'border-white/40 bg-white/10'
                        : 'border-white/20 bg-navy-800/30 hover:bg-navy-800/50'
                    }`}
                    onClick={() => handleInputChange('ownership.type', ownershipType.type)}
                  >
                    <div className="flex items-start space-x-4">
                      <div 
                        className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: ownershipType.color + '20', border: `2px solid ${ownershipType.color}` }}
                      >
                        <Icon className="h-6 w-6" style={{ color: ownershipType.color }} />
                      </div>
                      
                      <div className="flex-1">
                        <h4 
                          className="text-lg font-semibold mb-2"
                          style={{ color: isSelected ? ownershipType.color : '#ffffff' }}
                        >
                          {ownershipType.title}
                        </h4>
                        <p className="text-gray-300 text-sm mb-3">
                          {ownershipType.description}
                        </p>
                        
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">Benefits:</p>
                          {ownershipType.benefits.map((benefit, index) => (
                            <div key={index} className="flex items-center text-sm text-gray-300">
                              <div 
                                className="w-1.5 h-1.5 rounded-full mr-2"
                                style={{ backgroundColor: ownershipType.color }}
                              />
                              {benefit}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        isSelected ? 'border-white' : 'border-gray-400'
                      }`}>
                        {isSelected && (
                          <div className="w-2.5 h-2.5 rounded-full bg-white" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Community Found Claim Information */}
            {formData.ownership.type === 'community-found' && (
              <div className="mt-4 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Info className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="text-blue-200 font-medium mb-2">Business Owner Claim Process</h5>
                    <p className="text-blue-200 text-sm mb-3">
                      This listing can be claimed by the business owner through a verification process. 
                      You will maintain affiliate credit as the original listing agent.
                    </p>
                    <div className="bg-blue-800/30 p-3 rounded border border-blue-500/20">
                      <p className="text-blue-100 text-sm font-medium">
                        To claim this listing, business owners should contact:
                      </p>
                      <p className="text-blue-200 text-sm mt-1">
                        <strong>listing@wanderingfootprint.org</strong>
                      </p>
                      <p className="text-blue-300 text-xs mt-2">
                        Verification required: Business registration, domain ownership, or other qualifying documentation
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Affiliate Credit Information */}
            <div className="mt-4 p-4 bg-green-900/20 border border-green-500/30 rounded-lg">
              <div className="flex items-start space-x-3">
                <Award className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="text-green-200 font-medium mb-2">Affiliate Credit System</h5>
                  <p className="text-green-200 text-sm mb-3">
                    As the original listing agent, you'll earn bonus tokens as the directory expands and receive 
                    marketplace revenue share when we launch our full marketplace with digital asset integration.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="bg-green-800/30 p-2 rounded">
                      <p className="text-green-100 font-medium">Bonus Tokens</p>
                      <p className="text-green-300">Earned for each referral</p>
                    </div>
                    <div className="bg-green-800/30 p-2 rounded">
                      <p className="text-green-100 font-medium">Revenue Share</p>
                      <p className="text-green-300">Future marketplace fees</p>
                    </div>
                    <div className="bg-green-800/30 p-2 rounded">
                      <p className="text-green-100 font-medium">Digital Assets</p>
                      <p className="text-green-300">Future NFT & token rewards</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Optional Notes */}
            <div className="mt-4">
              <label className="block text-white text-sm font-medium mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                value={formData.ownership.notes || ''}
                onChange={(e) => handleInputChange('ownership.notes', e.target.value)}
                rows={3}
                className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Any additional context about your relationship to this listing..."
              />
            </div>
          </section>

          {/* Basic Information */}
          <section>
            <h3 
              className="text-xl font-semibold mb-4"
              style={{ color: categoryTheme.color }}
            >
              Basic Information
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Give your listing a catchy title"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Short Description *
                </label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Brief description that will appear in search results"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Detailed About Section *
                </label>
                <textarea
                  required
                  value={formData.about}
                  onChange={(e) => handleInputChange('about', e.target.value)}
                  rows={6}
                  className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tell your full story - this can be expanded/collapsed by viewers"
                />
              </div>
            </div>
          </section>

          {/* Vehicle Information - Only show for relevant categories */}
          {showVehicleFields && (
            <section>
              <h3 
                className="text-xl font-semibold mb-4"
                style={{ color: categoryTheme.color }}
              >
                Vehicle Information
                <span className="text-sm text-gray-400 font-normal ml-2">(Optional - helps others find your specific vehicle type)</span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Make
                  </label>
                  <input
                    type="text"
                    value={formData.vehicle?.make || ''}
                    onChange={(e) => handleInputChange('vehicle.make', e.target.value)}
                    className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ford, International, Blue Bird, etc."
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Model
                  </label>
                  <input
                    type="text"
                    value={formData.vehicle?.model || ''}
                    onChange={(e) => handleInputChange('vehicle.model', e.target.value)}
                    className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Transit, Sprinter, All American, etc."
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Year
                  </label>
                  <input
                    type="text"
                    value={formData.vehicle?.year || ''}
                    onChange={(e) => handleInputChange('vehicle.year', e.target.value)}
                    className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="2020, 1995, etc."
                  />
                </div>
              </div>

              <div className="mt-3 p-3 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                <p className="text-blue-200 text-sm">
                  <AlertCircle className="h-4 w-4 inline mr-2" />
                  Vehicle information will be automatically added as search tags, making it easier for others to find listings with similar vehicles.
                </p>
              </div>
            </section>
          )}

          {/* Location */}
          <section>
            <h3 
              className="text-xl font-semibold mb-4"
              style={{ color: categoryTheme.color }}
            >
              Location
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Country *
                </label>
                <input
                  type="text"
                  required
                  value={formData.location.country}
                  onChange={(e) => handleInputChange('location.country', e.target.value)}
                  className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="United States"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  Province (Canada)
                </label>
                <input
                  type="text"
                  value={formData.location.province}
                  onChange={(e) => handleInputChange('location.province', e.target.value)}
                  className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="British Columbia"
                />
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">
                  State (US)
                </label>
                <input
                  type="text"
                  value={formData.location.state}
                  onChange={(e) => handleInputChange('location.state', e.target.value)}
                  className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="California"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="showOnMap"
                checked={formData.location.showOnMap}
                onChange={(e) => handleInputChange('location.showOnMap', e.target.checked)}
                className="rounded border-white/20 bg-navy-800/50 text-blue-500 focus:ring-blue-500"
              />
              <label htmlFor="showOnMap" className="text-white text-sm">
                Show my location on the public map
              </label>
            </div>
          </section>

          {/* Categories */}
          <section>
            <h3 
              className="text-xl font-semibold mb-4"
              style={{ color: categoryTheme.color }}
            >
              Categories
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {Object.entries(categoryThemes).map(([key, theme]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleCategory(key)}
                  className={`p-3 rounded-lg border transition-all ${
                    formData.categories.includes(key)
                      ? 'border-white/40 bg-white/10'
                      : 'border-white/20 bg-navy-800/30 hover:bg-navy-800/50'
                  }`}
                >
                  <span 
                    className="text-sm font-medium"
                    style={{ color: formData.categories.includes(key) ? theme.color : '#ffffff' }}
                  >
                    {theme.name}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Hashtags */}
          <section>
            <h3 
              className="text-xl font-semibold mb-4"
              style={{ color: categoryTheme.color }}
            >
              Hashtags
              {showVehicleFields && formData.vehicle && (formData.vehicle.make || formData.vehicle.model || formData.vehicle.year) && (
                <span className="text-sm text-gray-400 font-normal ml-2">
                  (Vehicle tags will be auto-added: {[
                    formData.vehicle.make?.toLowerCase(),
                    formData.vehicle.model?.toLowerCase().replace(/\s+/g, '-'),
                    formData.vehicle.year
                  ].filter(Boolean).join(', ')})
                </span>
              )}
            </h3>
            
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newHashtag}
                onChange={(e) => setNewHashtag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addHashtag())}
                className="flex-1 px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Add hashtag (without #)"
              />
              <button
                type="button"
                onClick={addHashtag}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {formData.hashtags.map(hashtag => (
                <span
                  key={hashtag}
                  className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-white text-sm"
                >
                  #{hashtag}
                  <button
                    type="button"
                    onClick={() => removeHashtag(hashtag)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </section>

          {/* Advanced Image Upload System */}
          <section>
            <h3 
              className="text-xl font-semibold mb-4"
              style={{ color: categoryTheme.color }}
            >
              Images
              <span className="text-sm text-gray-400 font-normal ml-2">
                (Up to 50 images • Drag to reorder • Click star to set main image)
              </span>
            </h3>
            
            {/* Add Image Input */}
            <div className="flex gap-2 mb-6">
              <input
                type="url"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                className="flex-1 px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Image URL (https://...)"
              />
              <button
                type="button"
                onClick={addImage}
                disabled={formData.images.length >= 50}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  formData.images.length >= 50
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                <Upload className="h-5 w-5" />
              </button>
            </div>

            {/* Image Count */}
            <div className="mb-4 text-sm text-gray-400">
              {formData.images.length} / 50 images uploaded
              {formData.images.length >= 50 && (
                <span className="text-yellow-400 ml-2">Maximum reached</span>
              )}
            </div>

            {/* Image Grid with Drag and Drop */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {formData.images.map((image, index) => (
                <div
                  key={image.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, index)}
                  className={`relative group cursor-move border-2 rounded-lg overflow-hidden transition-all ${
                    image.isMain 
                      ? 'border-yellow-400 shadow-lg shadow-yellow-400/20' 
                      : 'border-white/20 hover:border-white/40'
                  } ${draggedImageIndex === index ? 'opacity-50' : ''}`}
                >
                  {/* Drag Handle */}
                  <div className="absolute top-2 left-2 bg-black/70 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <GripVertical className="h-3 w-3" />
                  </div>

                  {/* Main Image Star */}
                  <button
                    type="button"
                    onClick={() => setMainImage(image.id)}
                    className={`absolute top-2 right-8 p-1 rounded transition-all z-10 ${
                      image.isMain
                        ? 'bg-yellow-400 text-black'
                        : 'bg-black/70 text-white hover:bg-yellow-400 hover:text-black opacity-0 group-hover:opacity-100'
                    }`}
                    title={image.isMain ? 'Main image' : 'Set as main image'}
                  >
                    <Star className={`h-3 w-3 ${image.isMain ? 'fill-current' : ''}`} />
                  </button>

                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => removeImage(image.id)}
                    className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>

                  {/* Image */}
                  <img
                    src={image.url}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-24 object-cover"
                  />

                  {/* Image Position Indicator */}
                  <div className="absolute bottom-1 left-1 bg-black/70 text-white px-1.5 py-0.5 rounded text-xs">
                    {index + 1}
                  </div>

                  {/* Main Image Label */}
                  {image.isMain && (
                    <div className="absolute bottom-1 right-1 bg-yellow-400 text-black px-1.5 py-0.5 rounded text-xs font-medium">
                      MAIN
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Image Upload Instructions */}
            {formData.images.length === 0 && (
              <div className="text-center py-8 border-2 border-dashed border-white/20 rounded-lg">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-400 mb-2">No images uploaded yet</p>
                <p className="text-gray-500 text-sm">Add your first image using the URL input above</p>
              </div>
            )}

            {/* Main Image Info */}
            {formData.images.length > 0 && (
              <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-500/30 rounded-lg">
                <div className="flex items-start space-x-2">
                  <Star className="h-4 w-4 text-yellow-400 mt-0.5 flex-shrink-0 fill-current" />
                  <div>
                    <p className="text-yellow-200 text-sm">
                      <strong>Main Image:</strong> This image will be displayed as the primary image on listing cards and category pages.
                    </p>
                    <p className="text-yellow-300 text-xs mt-1">
                      Drag images to reorder them • Click the star to change the main image
                    </p>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Social Links */}
          <section>
            <h3 
              className="text-xl font-semibold mb-4"
              style={{ color: categoryTheme.color }}
            >
              Social Links & Websites
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-4">
              <input
                type="text"
                value={newSocialLink.platform}
                onChange={(e) => setNewSocialLink(prev => ({ ...prev, platform: e.target.value }))}
                className="px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Platform (instagram, youtube, etc.)"
              />
              <input
                type="url"
                value={newSocialLink.url}
                onChange={(e) => setNewSocialLink(prev => ({ ...prev, url: e.target.value }))}
                className="px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="URL"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setNewSocialLink(prev => ({ ...prev, isAffiliate: !prev.isAffiliate }))}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    newSocialLink.isAffiliate
                      ? 'bg-yellow-600 text-black'
                      : 'bg-navy-800/50 border border-white/20 text-white'
                  }`}
                >
                  Affiliate
                </button>
                <button
                  type="button"
                  onClick={addSocialLink}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {formData.socialLinks.map((link, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-navy-800/30 border border-white/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <span className="text-white font-medium capitalize">{link.platform}</span>
                    <span className="text-gray-400 text-sm">{link.url}</span>
                    {link.isAffiliate && (
                      <span className="px-2 py-1 bg-yellow-600 text-black text-xs rounded-full flex items-center space-x-1 font-medium">
                        <AlertCircle className="h-3 w-3" />
                        <span>Affiliate</span>
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSocialLink(index)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Contact */}
          <section>
            <h3 
              className="text-xl font-semibold mb-4"
              style={{ color: categoryTheme.color }}
            >
              Contact Information
            </h3>
            
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                Email (optional)
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="your@email.com"
              />
            </div>
          </section>

          {/* Submit */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-white/20">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-lg font-medium transition-colors"
              style={{ 
                backgroundColor: categoryTheme.color,
                color: categoryTheme.color === '#FACC15' ? '#000000' : '#FFFFFF'
              }}
            >
              Create Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
