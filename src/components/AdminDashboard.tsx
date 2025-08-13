import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Flag, 
  CheckCircle, 
  XCircle, 
  Edit, 
  Eye, 
  MessageSquare,
  AlertTriangle,
  Users,
  FileText,
  Settings,
  Plus
} from 'lucide-react';
import { mockListings } from '../data/mockData';
import { categoryThemes, getCategoryTheme } from '../data/categories';

interface PendingCategory {
  id: string;
  name: string;
  requestedBy: string;
  requestedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

interface ListingFlag {
  id: string;
  listingId: string;
  reason: string;
  flaggedAt: string;
  status: 'pending' | 'resolved';
}

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'listings' | 'categories' | 'flags'>('overview');
  const [selectedListing, setSelectedListing] = useState<string | null>(null);
  const [modificationRequest, setModificationRequest] = useState('');
  const [showModificationModal, setShowModificationModal] = useState(false);

  // Mock data for admin features
  const [pendingCategories] = useState<PendingCategory[]>([
    {
      id: '1',
      name: 'Tiny Homes',
      requestedBy: 'user123',
      requestedAt: '2024-01-15',
      status: 'pending'
    },
    {
      id: '2',
      name: 'Off-Grid Living',
      requestedBy: 'user456',
      requestedAt: '2024-01-14',
      status: 'pending'
    }
  ]);

  const [flaggedListings] = useState<ListingFlag[]>([
    {
      id: '1',
      listingId: 'listing-1',
      reason: 'Inappropriate content',
      flaggedAt: '2024-01-16',
      status: 'pending'
    }
  ]);

  const handleApproveCategory = (categoryId: string) => {
    console.log('Approving category:', categoryId);
    // In real app, this would update the backend
    alert('Category approved! (Demo mode)');
  };

  const handleRejectCategory = (categoryId: string) => {
    console.log('Rejecting category:', categoryId);
    alert('Category rejected! (Demo mode)');
  };

  const handleFlagListing = (listingId: string) => {
    console.log('Flagging listing:', listingId);
    alert('Listing flagged! (Demo mode)');
  };

  const handleSendModificationRequest = () => {
    if (!selectedListing || !modificationRequest.trim()) return;
    
    console.log('Sending modification request:', {
      listingId: selectedListing,
      request: modificationRequest
    });
    
    alert('Modification request sent to user! (Demo mode)');
    setShowModificationModal(false);
    setModificationRequest('');
    setSelectedListing(null);
  };

  const openModificationModal = (listingId: string) => {
    setSelectedListing(listingId);
    setShowModificationModal(true);
  };

  const stats = {
    totalListings: mockListings.length,
    pendingCategories: pendingCategories.filter(c => c.status === 'pending').length,
    flaggedListings: flaggedListings.filter(f => f.status === 'pending').length,
    totalUsers: 156 // Mock data
  };

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: `url("https://cdn.chatandbuild.com/users/688ac7db9963427649f6554b/photo2025-07-3112-17-05-1753989458873-225019963.jpg")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-80"></div>

      {/* Content */}
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="p-6 border-b border-white/20 backdrop-blur-sm bg-navy-900/30">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="flex items-center space-x-2 text-white hover:text-amber-400 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Site</span>
              </button>
              <div className="h-6 w-px bg-white/20"></div>
              <h1 className="text-2xl font-bold text-amber-500">Admin Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="px-3 py-1 bg-red-600 text-white rounded-full text-sm font-medium">
                ADMIN ONLY
              </div>
            </div>
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav className="p-6 border-b border-white/20 backdrop-blur-sm bg-navy-900/20">
          <div className="max-w-7xl mx-auto">
            <div className="flex space-x-8">
              {[
                { id: 'overview', label: 'Overview', icon: Settings },
                { id: 'listings', label: 'Listings', icon: FileText },
                { id: 'categories', label: 'Categories', icon: Plus },
                { id: 'flags', label: 'Flags', icon: Flag }
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-amber-600 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-8 w-8 text-blue-400" />
                      <div>
                        <p className="text-2xl font-bold text-white">{stats.totalListings}</p>
                        <p className="text-gray-300 text-sm">Total Listings</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                    <div className="flex items-center space-x-3">
                      <Users className="h-8 w-8 text-green-400" />
                      <div>
                        <p className="text-2xl font-bold text-white">{stats.totalUsers}</p>
                        <p className="text-gray-300 text-sm">Total Users</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                    <div className="flex items-center space-x-3">
                      <Plus className="h-8 w-8 text-yellow-400" />
                      <div>
                        <p className="text-2xl font-bold text-white">{stats.pendingCategories}</p>
                        <p className="text-gray-300 text-sm">Pending Categories</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                    <div className="flex items-center space-x-3">
                      <Flag className="h-8 w-8 text-red-400" />
                      <div>
                        <p className="text-2xl font-bold text-white">{stats.flaggedListings}</p>
                        <p className="text-gray-300 text-sm">Flagged Listings</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                  <h2 className="text-xl font-bold text-amber-500 mb-4">Recent Activity</h2>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 p-4 bg-navy-800/50 rounded-lg">
                      <Plus className="h-5 w-5 text-yellow-400" />
                      <div className="flex-1">
                        <p className="text-white">New category request: "Tiny Homes"</p>
                        <p className="text-gray-400 text-sm">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-navy-800/50 rounded-lg">
                      <Flag className="h-5 w-5 text-red-400" />
                      <div className="flex-1">
                        <p className="text-white">Listing flagged for review</p>
                        <p className="text-gray-400 text-sm">5 hours ago</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Listings Tab */}
            {activeTab === 'listings' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-amber-500">All Listings</h2>
                  <p className="text-gray-300">{mockListings.length} total listings</p>
                </div>

                <div className="grid gap-6">
                  {mockListings.map(listing => {
                    const categoryTheme = getCategoryTheme(listing.categories[0]);
                    const isNomadsListing = listing.categories.some(cat => 
                      cat.toLowerCase().includes('nomad') || 
                      cat.toLowerCase().includes('bus') || 
                      cat.toLowerCase().includes('skool')
                    );
                    
                    return (
                      <div 
                        key={listing.id} 
                        className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6"
                        style={isNomadsListing ? {
                          backgroundColor: 'rgba(251, 191, 36, 0.1)',
                          borderColor: 'rgba(251, 191, 36, 0.3)'
                        } : {}}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 
                                className="text-xl font-bold"
                                style={{ color: isNomadsListing ? '#FCD34D' : categoryTheme.color }}
                              >
                                {listing.title}
                              </h3>
                              {listing.verified && (
                                <CheckCircle className="h-5 w-5 text-green-400" />
                              )}
                              {isNomadsListing && (
                                <span className="px-2 py-1 bg-yellow-600/20 text-yellow-400 rounded-full text-xs font-medium">
                                  nOMads
                                </span>
                              )}
                            </div>
                            <p className="text-gray-300 mb-2">{listing.description}</p>
                            <p className="text-gray-400 text-sm">
                              Created by {listing.createdBy.name} • {listing.location.country}
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-2 ml-4">
                            <button
                              onClick={() => navigate(`/listing/${listing.id}`)}
                              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                              title="View Listing"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => openModificationModal(listing.id)}
                              className="p-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                              title="Request Modification"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleFlagListing(listing.id)}
                              className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                              title="Flag Listing"
                            >
                              <Flag className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Categories Tab */}
            {activeTab === 'categories' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-amber-500">Category Management</h2>
                  <p className="text-gray-300">{pendingCategories.length} pending requests</p>
                </div>

                {/* Pending Categories */}
                <div className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Pending Category Requests</h3>
                  
                  {pendingCategories.filter(c => c.status === 'pending').length === 0 ? (
                    <p className="text-gray-400">No pending category requests</p>
                  ) : (
                    <div className="space-y-4">
                      {pendingCategories
                        .filter(c => c.status === 'pending')
                        .map(category => (
                          <div key={category.id} className="flex items-center justify-between p-4 bg-navy-800/50 rounded-lg">
                            <div>
                              <h4 className="text-white font-medium">{category.name}</h4>
                              <p className="text-gray-400 text-sm">
                                Requested by {category.requestedBy} on {category.requestedAt}
                              </p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => handleApproveCategory(category.id)}
                                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                              >
                                <CheckCircle className="h-4 w-4" />
                                <span>Approve</span>
                              </button>
                              <button
                                onClick={() => handleRejectCategory(category.id)}
                                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                              >
                                <XCircle className="h-4 w-4" />
                                <span>Reject</span>
                              </button>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>

                {/* Existing Categories */}
                <div className="bg-navy-900/80 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-white mb-4">Existing Categories</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {Object.entries(categoryThemes).map(([key, theme]) => (
                      <div 
                        key={key}
                        className="p-4 border border-white/20 rounded-lg"
                        style={{ backgroundColor: `${theme.color}10` }}
                      >
                        <div className="flex items-center space-x-3">
                          <div 
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: theme.color }}
                          />
                          <span 
                            className="font-medium"
                            style={{ color: theme.color }}
                          >
                            {theme.name}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Flags Tab */}
            {activeTab === 'flags' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-amber-500">Flagged Content</h2>
                  <p className="text-gray-300">{flaggedListings.length} total flags</p>
                </div>

                <div className="space-y-4">
                  {flaggedListings.map(flag => {
                    const listing = mockListings.find(l => l.id === flag.listingId);
                    if (!listing) return null;

                    return (
                      <div key={flag.id} className="bg-navy-900/80 backdrop-blur-sm border border-red-500/30 rounded-2xl p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <AlertTriangle className="h-5 w-5 text-red-400" />
                              <h3 className="text-xl font-bold text-white">{listing.title}</h3>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                flag.status === 'pending' 
                                  ? 'bg-red-600/20 text-red-400' 
                                  : 'bg-green-600/20 text-green-400'
                              }`}>
                                {flag.status}
                              </span>
                            </div>
                            <p className="text-gray-300 mb-2">Reason: {flag.reason}</p>
                            <p className="text-gray-400 text-sm">Flagged on {flag.flaggedAt}</p>
                          </div>
                          
                          <div className="flex items-center space-x-2 ml-4">
                            <button
                              onClick={() => navigate(`/listing/${listing.id}`)}
                              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                              title="View Listing"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => openModificationModal(listing.id)}
                              className="p-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                              title="Request Modification"
                            >
                              <MessageSquare className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modification Request Modal */}
      {showModificationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-navy-900/95 backdrop-blur-sm border border-white/20 rounded-2xl max-w-2xl w-full">
            <div className="p-6 border-b border-white/20">
              <h3 className="text-xl font-bold text-amber-500">Send Modification Request</h3>
            </div>
            
            <div className="p-6">
              <label className="block text-white text-sm font-medium mb-2">
                Request Details
              </label>
              <textarea
                value={modificationRequest}
                onChange={(e) => setModificationRequest(e.target.value)}
                rows={6}
                className="w-full px-4 py-2 bg-navy-800/50 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="Describe what changes you'd like the user to make to their listing..."
              />
            </div>
            
            <div className="p-6 border-t border-white/20 flex justify-end space-x-4">
              <button
                onClick={() => setShowModificationModal(false)}
                className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSendModificationRequest}
                className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
