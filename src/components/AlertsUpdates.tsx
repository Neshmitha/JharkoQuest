import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  AlertTriangle, 
  Info, 
  Calendar, 
  Cloud, 
  Car, 
  Shield, 
  MapPin, 
  Clock, 
  Eye, 
  Heart, 
  Share2, 
  Filter,
  ChevronDown,
  Sparkles,
  Users,
  Music,
  Utensils
} from 'lucide-react';
import { getAllTouristUpdates, TouristUpdate } from '../services/providerService';

// Mock tourist updates for demonstration
const mockTouristUpdates: TouristUpdate[] = [
  {
    id: 'mock-update-1',
    title: 'Sarhul Festival Celebration 2025',
    content: 'The grand Sarhul festival will be celebrated from March 15-17, 2025. Traditional dances, cultural programs, and local food stalls will be available. Best time to experience authentic tribal culture. Join us for three days of vibrant celebrations including traditional Sarhul dance, tribal music performances, and authentic local cuisine.',
    type: 'festival',
    location: 'Tribal Villages, Ranchi',
    date: '2025-03-15',
    priority: 'high',
    image: 'https://tse3.mm.bing.net/th/id/OIP.-RrQaB8bPDwFZkswtjZmfAHaEK?pid=Api&P=0&h=180',
    createdAt: new Date('2024-01-20'),
    views: 567,
    likes: 89,
    provider: 'Jharkhand Heritage Tours',
    providerType: 'Tour & Travel Services',
    authorId: 'mock-provider-1'
  },
  {
    id: 'mock-update-2',
    title: 'Weather Alert: Heavy Rainfall Expected',
    content: 'Monsoon season approaching. Heavy rainfall expected from June 15-20. Waterfall visits recommended but exercise caution. Road conditions may be affected. Please carry rain gear and avoid trekking during heavy downpours. Emergency contact numbers are available 24/7.',
    type: 'weather',
    location: 'Entire Jharkhand',
    date: '2025-06-15',
    priority: 'medium',
    createdAt: new Date('2024-01-19'),
    views: 234,
    likes: 23,
    provider: 'Adventure Sports Jharkhand',
    providerType: 'Adventure & Sports',
    authorId: 'mock-provider-4'
  },
  {
    id: 'mock-update-3',
    title: 'New Adventure Sports at Netarhat',
    content: 'Rock climbing and paragliding facilities now available at Netarhat. Professional instructors and safety equipment provided. Advance booking recommended. Special discount for groups of 5 or more. All safety certifications and equipment included in the package.',
    type: 'event',
    location: 'Netarhat, Latehar',
    date: '2025-01-20',
    priority: 'medium',
    createdAt: new Date('2024-01-18'),
    views: 345,
    likes: 56,
    provider: 'Adventure Sports Jharkhand',
    providerType: 'Adventure & Sports',
    authorId: 'mock-provider-4'
  },
  {
    id: 'mock-update-4',
    title: 'Special Handicraft Exhibition',
    content: 'Traditional tribal handicraft exhibition from February 1-15, 2025. Featuring authentic Dokra art, bamboo crafts, and handwoven textiles. Meet local artisans and learn traditional techniques. Special workshop sessions available for tourists.',
    type: 'event',
    location: 'Main Bazaar, Ranchi',
    date: '2025-02-01',
    priority: 'low',
    createdAt: new Date('2024-01-17'),
    views: 189,
    likes: 34,
    provider: 'Tribal Handicrafts Emporium',
    providerType: 'Handicrafts & Souvenirs',
    authorId: 'mock-provider-2'
  },
  {
    id: 'mock-update-5',
    title: 'Road Closure: Hundru Falls Route',
    content: 'Temporary road closure on Hundru Falls route due to maintenance work from January 25-30, 2025. Alternative route via Taimara available. Please plan accordingly and allow extra travel time. Local transportation services will be available.',
    type: 'transport',
    location: 'Hundru Falls, Ranchi',
    date: '2025-01-25',
    priority: 'high',
    createdAt: new Date('2024-01-16'),
    views: 456,
    likes: 67,
    provider: 'Jharkhand Heritage Tours',
    providerType: 'Tour & Travel Services',
    authorId: 'mock-provider-1'
  },
  {
    id: 'mock-update-6',
    title: 'Traditional Food Festival',
    content: 'Experience authentic Jharkhandi cuisine at our Traditional Food Festival from March 1-7, 2025. Featuring Dhuska, Rugra, Handia, and other tribal delicacies. Live cooking demonstrations and cultural performances included.',
    type: 'festival',
    location: 'Station Road, Ranchi',
    date: '2025-03-01',
    priority: 'medium',
    createdAt: new Date('2024-01-15'),
    views: 298,
    likes: 45,
    provider: 'Ranchi Food Paradise',
    providerType: 'Restaurant & Food',
    authorId: 'mock-provider-3'
  }
];
const updateTypes = [
  { id: 'all', label: 'All Updates', icon: Bell, color: 'bg-gray-100 text-gray-700' },
  { id: 'festival', label: 'Festivals', icon: Sparkles, color: 'bg-pink-100 text-pink-700' },
  { id: 'event', label: 'Events', icon: Calendar, color: 'bg-blue-100 text-blue-700' },
  { id: 'weather', label: 'Weather', icon: Cloud, color: 'bg-yellow-100 text-yellow-700' },
  { id: 'transport', label: 'Transport', icon: Car, color: 'bg-green-100 text-green-700' },
  { id: 'safety', label: 'Safety', icon: Shield, color: 'bg-red-100 text-red-700' }
];

const priorityColors = {
  high: 'bg-red-100 text-red-700 border-red-200',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  low: 'bg-green-100 text-green-700 border-green-200'
};

export default function AlertsUpdates() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'recent' | 'priority' | 'popular'>('recent');
  const [likedUpdates, setLikedUpdates] = useState<Set<string>>(new Set());
  const [touristUpdates, setTouristUpdates] = useState<TouristUpdate[]>([]);
  const [loading, setLoading] = useState(true);

  // Load tourist updates from Firestore
  useEffect(() => {
    const loadTouristUpdates = async () => {
      try {
        setLoading(true);
        const fetchedUpdates = await getAllTouristUpdates();
        
        if (fetchedUpdates.length > 0) {
          // Show real updates with some mock data for demonstration
          setTouristUpdates([...fetchedUpdates, ...mockTouristUpdates]);
        } else {
          // If no real updates, show mock data only
          setTouristUpdates(mockTouristUpdates);
        }
      } catch (error) {
        console.error('Error loading tourist updates:', error);
        // If Firestore fails, show mock data
        setTouristUpdates(mockTouristUpdates);
      } finally {
        setLoading(false);
      }
    };

    loadTouristUpdates();
  }, []);

  const filteredUpdates = activeFilter === 'all' 
    ? touristUpdates 
    : touristUpdates.filter(update => update.type === activeFilter);

  const sortedUpdates = [...filteredUpdates].sort((a, b) => {
    switch (sortBy) {
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      case 'popular':
        return (b.likes + b.views) - (a.likes + a.views);
      default: // recent
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const handleLike = (updateId: string) => {
    setLikedUpdates(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(updateId)) {
        newLiked.delete(updateId);
      } else {
        newLiked.add(updateId);
      }
      return newLiked;
    });
  };

  const getTypeIcon = (type: string) => {
    const typeConfig = updateTypes.find(t => t.id === type);
    if (!typeConfig) return Bell;
    return typeConfig.icon;
  };

  const getTypeEmoji = (type: string) => {
    switch (type) {
      case 'festival': return '🎉';
      case 'event': return '📅';
      case 'weather': return '🌤️';
      case 'transport': return '🚗';
      case 'safety': return '⚠️';
      default: return '📢';
    }
  };

  const getTimeAgo = (date: Date): string => {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) {
      return 'Just now';
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    } else if (diffInSeconds < 604800) {
      const days = Math.floor(diffInSeconds / 86400);
      return `${days} day${days > 1 ? 's' : ''} ago`;
    } else {
      const weeks = Math.floor(diffInSeconds / 604800);
      return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="text-gray-600 mt-4">Loading updates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Mock Data Notice */}
      <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <Info className="h-5 w-5 text-blue-600" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">
              Demo Content Notice
            </h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                The updates shown below include demonstration content for testing purposes. 
                Real updates from service providers will appear here once they start posting.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
          <Bell className="h-8 w-8 mr-3 text-blue-600" />
          Tourist Alerts & Updates
        </h1>
        <p className="text-gray-600 mb-6">Stay informed about festivals, events, weather, and important updates from local service providers</p>
        
        {/* Filter and Sort Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          {/* Type Filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="h-5 w-5 text-gray-500 flex-shrink-0" />
            {updateTypes.map(type => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  onClick={() => setActiveFilter(type.id)}
                  className={`
                    flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap
                    ${activeFilter === type.id 
                      ? type.color + ' shadow-md transform scale-105' 
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }
                  `}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {type.label}
                </button>
              );
            })}
          </div>

          {/* Sort Options */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Sort by:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="recent">Most Recent</option>
                <option value="priority">Priority</option>
                <option value="popular">Most Popular</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{touristUpdates.length}</div>
            <div className="text-sm text-gray-600">Total Updates</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-pink-600">
              {touristUpdates.filter(u => u.type === 'festival').length}
            </div>
            <div className="text-sm text-gray-600">Festivals</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-red-600">
              {touristUpdates.filter(u => u.priority === 'high').length}
            </div>
            <div className="text-sm text-gray-600">High Priority</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {touristUpdates.reduce((sum, u) => sum + u.views, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Views</div>
          </div>
        </div>
      </div>

      {/* Updates List */}
      <div className="space-y-6">
        {sortedUpdates.map(update => {
          const TypeIcon = getTypeIcon(update.type);
          return (
            <div key={update.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]">
              {/* Mock Data Badge */}
              {update.id.startsWith('mock-') && (
                <div className="bg-blue-100 border-b border-blue-200 px-6 py-3">
                  <div className="flex items-center text-blue-800">
                    <Info className="h-4 w-4 mr-2" />
                    <span className="text-sm font-medium">DEMO UPDATE</span>
                    <span className="text-xs text-blue-600 ml-2">• This is sample content for demonstration</span>
                  </div>
                </div>
              )}
              
              {/* Update Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${
                      update.type === 'festival' ? 'bg-pink-100' :
                      update.type === 'event' ? 'bg-blue-100' :
                      update.type === 'weather' ? 'bg-yellow-100' :
                      update.type === 'transport' ? 'bg-green-100' :
                      'bg-red-100'
                    }`}>
                      {getTypeEmoji(update.type)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{update.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span>{update.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span>{new Date(update.date).toLocaleDateString()}</span>
                        </div>
                        <span>•</span>
                        <span>{getTimeAgo(update.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${priorityColors[update.priority]}`}>
                      {update.priority.toUpperCase()} PRIORITY
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      updateTypes.find(t => t.id === update.type)?.color || 'bg-gray-100 text-gray-700'
                    }`}>
                      {updateTypes.find(t => t.id === update.type)?.label}
                    </span>
                  </div>
                </div>

                {/* Provider Info */}
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">Posted by: {update.provider}</p>
                      <p className="text-xs text-gray-600">{update.providerType}</p>
                    </div>
                    <div className="flex items-center text-xs text-gray-500">
                      <Users className="h-3 w-3 mr-1" />
                      <span>Verified Provider</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Update Image */}
              {update.image && (
                <div className="relative">
                  <img 
                    src={update.image} 
                    alt={update.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              )}

              {/* Update Content */}
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed mb-6">{update.content}</p>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-6">
                    <button
                      onClick={() => handleLike(update.id)}
                      className={`
                        flex items-center space-x-2 transition-colors duration-200
                        ${likedUpdates.has(update.id) 
                          ? 'text-red-500' 
                          : 'text-gray-500 hover:text-red-500'
                        }
                      `}
                    >
                      <Heart className={`h-5 w-5 ${likedUpdates.has(update.id) ? 'fill-current' : ''}`} />
                      <span className="text-sm font-medium">
                        {update.likes + (likedUpdates.has(update.id) ? 1 : 0)}
                      </span>
                    </button>
                    
                    <div className="flex items-center space-x-2 text-gray-500">
                      <Eye className="h-5 w-5" />
                      <span className="text-sm font-medium">{update.views} views</span>
                    </div>

                    <div className="flex items-center space-x-2 text-gray-500">
                      <Clock className="h-5 w-5" />
                      <span className="text-sm font-medium">{getTimeAgo(update.createdAt)}</span>
                    </div>
                  </div>
                  
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors duration-200">
                    <Share2 className="h-5 w-5" />
                    <span className="text-sm font-medium">Share</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {sortedUpdates.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📢</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No updates found</h3>
          <p className="text-gray-500 mb-6">
            {touristUpdates.length === 0 
              ? 'No updates have been posted yet. Check back later!' 
              : 'No updates available for the selected filter'
            }
          </p>
          <button
            onClick={() => setActiveFilter('all')}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg"
          >
            View All Updates
          </button>
        </div>
      )}
    </div>
  );
}