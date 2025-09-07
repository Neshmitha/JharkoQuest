import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, 
  Users, 
  Calendar, 
  DollarSign, 
  BarChart3, 
  MapPin, 
  MessageSquare,
  Menu,
  User,
  Store,
  Edit,
  Megaphone,
  Save,
  X,
  Phone,
  Mail,
  Globe,
  Clock,
  Star,
  TrendingUp,
  Eye,
  Heart,
  Share2,
  Upload,
  Image as ImageIcon,
  Tag,
  Package,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import { 
  createMarketingPost, 
  createTouristUpdate, 
  getAllMarketingPosts, 
  getProviderMarketingPosts,
  getProviderTouristUpdates
} from '../services/providerService';
import { 
  Plus,   
  Filter, 
  ChevronDown, 
  Award, 
  Zap, 
  Send, 
  AlertTriangle, 
  Info,  
  ExternalLink, 
  Navigation, 
  Bookmark,  
  Camera, 
  Image, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Palette, 
  Target, 
  Activity,  
  RefreshCw, 
  ArrowUp, 
  ArrowDown, 
  Minus, 
  Bell, 
  Shield, 
  Car, 
  Cloud, 
  Trash2, 
  Utensils 
} from 'lucide-react';
interface BusinessProfile {
  businessName: string;
  ownerName: string;
  category: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  openingHours: string;
  services: string[];
  images: string[];
  rating: number;
  totalReviews: number;
  established: string;
  license: string;
}

interface MarketingPost {
  id: string;
  title: string;
  description: string;
  images: string[];
  category: 'shop' | 'service' | 'product' | 'offer';
  price?: string;
  location: string;
  contact: string;
  createdAt: string;
  views: number;
  likes: number;
  isActive: boolean;
}

interface TouristUpdate {
  id: string;
  title: string;
  content: string;
  type: 'festival' | 'event' | 'weather' | 'transport' | 'safety';
  location: string;
  date: string;
  priority: 'low' | 'medium' | 'high';
  image?: string;
  createdAt: string;
  views: number;
  likes: number;
}

const mockBusinessProfile: BusinessProfile = {
  businessName: "Jharkhand Heritage Tours",
  ownerName: "Rajesh Kumar Singh",
  category: "Tour & Travel Services",
  description: "Authentic Jharkhand tourism experiences with local expertise. We specialize in tribal culture tours, waterfall expeditions, and spiritual journeys across Jharkhand.",
  address: "Main Road, Ranchi, Jharkhand 834001",
  phone: "+91-9876543210",
  email: "info@jharkhandheritage.com",
  website: "www.jharkhandheritage.com",
  openingHours: "9:00 AM - 7:00 PM (Mon-Sat)",
  services: ["Guided Tours", "Transportation", "Accommodation", "Cultural Programs", "Adventure Activities"],
  images: [
    "https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg",
    "https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg",
    "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
  ],
  rating: 4.8,
  totalReviews: 156,
  established: "2018",
  license: "JH-TOUR-2018-001234"
};

const mockMarketingPosts: MarketingPost[] = [
  {
    id: '1',
    title: 'Special Hundru Falls Package',
    description: 'Complete day tour to Hundru Falls with transportation, guide, and lunch. Perfect for families and photography enthusiasts.',
    images: ['https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg'],
    category: 'service',
    price: '₹1,500 per person',
    location: 'Hundru Falls, Ranchi',
    contact: '+91-9876543210',
    createdAt: '2 days ago',
    views: 234,
    likes: 45,
    isActive: true
  },
  {
    id: '2',
    title: 'Traditional Handicrafts Shop',
    description: 'Authentic tribal handicrafts, handwoven textiles, and traditional jewelry. Direct from local artisans.',
    images: ['https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'],
    category: 'shop',
    price: 'Starting ₹200',
    location: 'Main Bazaar, Ranchi',
    contact: '+91-9876543210',
    createdAt: '1 week ago',
    views: 456,
    likes: 78,
    isActive: true
  },
  {
    id: '3',
    title: 'Tribal Culture Experience',
    description: 'Immersive 2-day tribal village experience with traditional food, dance, and craft workshops.',
    images: ['https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg'],
    category: 'service',
    price: '₹3,500 per person',
    location: 'Tribal Villages, Ranchi',
    contact: '+91-9876543210',
    createdAt: '3 days ago',
    views: 189,
    likes: 32,
    isActive: true
  }
];

const mockTouristUpdates: TouristUpdate[] = [
  {
    id: '1',
    title: 'Sarhul Festival Celebration 2025',
    content: 'The grand Sarhul festival will be celebrated from March 15-17, 2025. Traditional dances, cultural programs, and local food stalls will be available. Best time to experience authentic tribal culture.',
    type: 'festival',
    location: 'Tribal Villages, Ranchi',
    date: '2025-03-15',
    priority: 'high',
    image: 'https://tse3.mm.bing.net/th/id/OIP.-RrQaB8bPDwFZkswtjZmfAHaEK?pid=Api&P=0&h=180',
    createdAt: '1 day ago',
    views: 567,
    likes: 89
  },
  {
    id: '2',
    title: 'Weather Alert: Heavy Rainfall Expected',
    content: 'Monsoon season approaching. Heavy rainfall expected from June 15-20. Waterfall visits recommended but exercise caution. Road conditions may be affected.',
    type: 'weather',
    location: 'Entire Jharkhand',
    date: '2025-06-15',
    priority: 'medium',
    createdAt: '3 hours ago',
    views: 234,
    likes: 23
  },
  {
    id: '3',
    title: 'New Adventure Sports at Netarhat',
    content: 'Rock climbing and paragliding facilities now available at Netarhat. Professional instructors and safety equipment provided. Advance booking recommended.',
    type: 'event',
    location: 'Netarhat, Latehar',
    date: '2025-01-20',
    priority: 'medium',
    createdAt: '2 days ago',
    views: 345,
    likes: 56
  }
];

export default function ProviderDashboard() {
  const { currentUser, userProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [businessProfile, setBusinessProfile] = useState<BusinessProfile>(mockBusinessProfile);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [marketingPosts, setMarketingPosts] = useState<MarketingPost[]>(mockMarketingPosts);
  const [touristUpdates, setTouristUpdates] = useState<TouristUpdate[]>(mockTouristUpdates);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showCreateUpdate, setShowCreateUpdate] = useState(false);
  const [editingPost, setEditingPost] = useState<MarketingPost | null>(null);
  const [editingUpdate, setEditingUpdate] = useState<TouristUpdate | null>(null);
  const [newMarketingPost, setNewMarketingPost] = useState({
    title: '',
    description: '',
    category: 'service' as 'shop' | 'service' | 'product' | 'offer',
    price: '',
    location: '',
    contact: '',
    images: ['']
  });
  const [newTouristUpdate, setNewTouristUpdate] = useState({
    title: '',
    content: '',
    type: 'event' as 'festival' | 'event' | 'weather' | 'transport' | 'safety',
    location: '',
    date: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    image: ''
  });
  const [postLoading, setPostLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);

  async function handleLogout() {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  }

  const menuItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: BarChart3 },
    { id: 'profile', label: 'Business Profile', icon: Store },
    { id: 'marketing', label: 'Marketing & Listings', icon: Megaphone },
    { id: 'updates', label: 'Tourist Updates', icon: Bell }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
          Welcome back, {businessProfile.ownerName}!
        </h2>
        <p className="text-xl text-gray-600">
          Manage your business and connect with tourists across Jharkhand
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-green-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Bookings</p>
              <p className="text-2xl font-semibold text-gray-900">24</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">This Month</p>
              <p className="text-2xl font-semibold text-gray-900">8</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-amber-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Revenue</p>
              <p className="text-2xl font-semibold text-gray-900">₹45,200</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                <Star className="h-5 w-5 text-purple-600" />
              </div>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Rating</p>
              <p className="text-2xl font-semibold text-gray-900">{businessProfile.rating}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-200 transform hover:scale-105">
          <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
            <Calendar className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Bookings</h3>
          <p className="text-gray-600 mb-4">View and manage your upcoming bookings</p>
          <button 
            onClick={() => setActiveSection('bookings')}
            className="text-green-600 font-medium hover:text-green-700 transition-colors"
          >
            View Bookings →
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-200 transform hover:scale-105">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
            <Megaphone className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Marketing Posts</h3>
          <p className="text-gray-600 mb-4">Promote your services and products</p>
          <button 
            onClick={() => setActiveSection('marketing')}
            className="text-blue-600 font-medium hover:text-blue-700 transition-colors"
          >
            Create Post →
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-200 transform hover:scale-105">
          <div className="flex items-center justify-center w-12 h-12 bg-amber-100 rounded-lg mb-4">
            <Bell className="h-6 w-6 text-amber-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Tourist Updates</h3>
          <p className="text-gray-600 mb-4">Share important information with tourists</p>
          <button 
            onClick={() => setActiveSection('updates')}
            className="text-amber-600 font-medium hover:text-amber-700 transition-colors"
          >
            Post Update →
          </button>
        </div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Business Profile</h2>
        <button
          onClick={() => setIsEditingProfile(!isEditingProfile)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
        >
          {isEditingProfile ? <Save className="h-4 w-4 mr-2" /> : <Edit className="h-4 w-4 mr-2" />}
          {isEditingProfile ? 'Save Changes' : 'Edit Profile'}
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Images */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Images</h3>
            <div className="grid grid-cols-1 gap-4">
              {businessProfile.images.map((image, index) => (
                <div key={index} className="relative">
                  <img 
                    src={image} 
                    alt={`Business ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  {isEditingProfile && (
                    <button className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600">
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
              {isEditingProfile && (
                <button className="w-full h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center hover:border-gray-400 transition-colors">
                  <div className="text-center">
                    <Camera className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Add Image</p>
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
                {isEditingProfile ? (
                  <input
                    type="text"
                    value={businessProfile.businessName}
                    onChange={(e) => setBusinessProfile(prev => ({ ...prev, businessName: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900 font-medium">{businessProfile.businessName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Owner Name</label>
                {isEditingProfile ? (
                  <input
                    type="text"
                    value={businessProfile.ownerName}
                    onChange={(e) => setBusinessProfile(prev => ({ ...prev, ownerName: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{businessProfile.ownerName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                {isEditingProfile ? (
                  <select
                    value={businessProfile.category}
                    onChange={(e) => setBusinessProfile(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Tour & Travel Services">Tour & Travel Services</option>
                    <option value="Accommodation">Accommodation</option>
                    <option value="Restaurant">Restaurant</option>
                    <option value="Handicrafts">Handicrafts</option>
                    <option value="Transportation">Transportation</option>
                  </select>
                ) : (
                  <p className="text-gray-900">{businessProfile.category}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Established</label>
                {isEditingProfile ? (
                  <input
                    type="text"
                    value={businessProfile.established}
                    onChange={(e) => setBusinessProfile(prev => ({ ...prev, established: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900">{businessProfile.established}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              {isEditingProfile ? (
                <textarea
                  value={businessProfile.description}
                  onChange={(e) => setBusinessProfile(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-900">{businessProfile.description}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                {isEditingProfile ? (
                  <input
                    type="tel"
                    value={businessProfile.phone}
                    onChange={(e) => setBusinessProfile(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900 flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-gray-500" />
                    {businessProfile.phone}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                {isEditingProfile ? (
                  <input
                    type="email"
                    value={businessProfile.email}
                    onChange={(e) => setBusinessProfile(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900 flex items-center">
                    <Mail className="h-4 w-4 mr-2 text-gray-500" />
                    {businessProfile.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
                {isEditingProfile ? (
                  <input
                    type="url"
                    value={businessProfile.website}
                    onChange={(e) => setBusinessProfile(prev => ({ ...prev, website: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900 flex items-center">
                    <Globe className="h-4 w-4 mr-2 text-gray-500" />
                    {businessProfile.website}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Opening Hours</label>
                {isEditingProfile ? (
                  <input
                    type="text"
                    value={businessProfile.openingHours}
                    onChange={(e) => setBusinessProfile(prev => ({ ...prev, openingHours: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                ) : (
                  <p className="text-gray-900 flex items-center">
                    <Clock className="h-4 w-4 mr-2 text-gray-500" />
                    {businessProfile.openingHours}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              {isEditingProfile ? (
                <textarea
                  value={businessProfile.address}
                  onChange={(e) => setBusinessProfile(prev => ({ ...prev, address: e.target.value }))}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="text-gray-900 flex items-start">
                  <MapPin className="h-4 w-4 mr-2 text-gray-500 mt-1" />
                  {businessProfile.address}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Services</label>
              <div className="flex flex-wrap gap-2">
                {businessProfile.services.map((service, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                    {service}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-500 mr-2" />
                  <span className="text-lg font-semibold text-gray-900">{businessProfile.rating}</span>
                </div>
                <p className="text-sm text-gray-600">{businessProfile.totalReviews} reviews</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-blue-500 mr-2" />
                  <span className="text-lg font-semibold text-gray-900">{businessProfile.established}</span>
                </div>
                <p className="text-sm text-gray-600">Established</p>
              </div>

              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center">
                  <Package className="h-5 w-5 text-purple-500 mr-2" />
                  <span className="text-lg font-semibold text-gray-900">{businessProfile.license}</span>
                </div>
                <p className="text-sm text-gray-600">License No.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMarketing = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Marketing & Listings</h2>
        <button
          onClick={() => setShowCreatePost(true)}
          className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-200 shadow-lg flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Create Marketing Post
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {marketingPosts.map(post => (
          <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative">
              <img 
                src={post.images[0]} 
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  post.category === 'service' ? 'bg-blue-100 text-blue-700' :
                  post.category === 'shop' ? 'bg-green-100 text-green-700' :
                  post.category === 'product' ? 'bg-purple-100 text-purple-700' :
                  'bg-orange-100 text-orange-700'
                }`}>
                  {post.category}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-lg">
                <p className="text-sm font-medium">{post.price}</p>
              </div>
            </div>

            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h3>
              <p className="text-gray-600 text-sm mb-3">{post.description}</p>
              
              <div className="flex items-center text-sm text-gray-500 mb-3">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{post.location}</span>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    <span>{post.views}</span>
                  </div>
                  <div className="flex items-center">
                    <Heart className="h-4 w-4 mr-1" />
                    <span>{post.likes}</span>
                  </div>
                </div>
                <span>{post.createdAt}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${post.isActive ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <span className="text-sm text-gray-600">{post.isActive ? 'Active' : 'Inactive'}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <Edit className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderUpdates = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Tourist Updates</h2>
        <button
          onClick={() => setShowCreateUpdate(true)}
          className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-semibold rounded-xl hover:from-amber-700 hover:to-orange-700 transition-all duration-200 shadow-lg flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Post Update
        </button>
      </div>

      <div className="space-y-4">
        {touristUpdates.map(update => (
          <div key={update.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  update.type === 'festival' ? 'bg-pink-100' :
                  update.type === 'event' ? 'bg-blue-100' :
                  update.type === 'weather' ? 'bg-yellow-100' :
                  update.type === 'transport' ? 'bg-green-100' :
                  'bg-red-100'
                }`}>
                  {update.type === 'festival' ? '🎉' :
                   update.type === 'event' ? '📅' :
                   update.type === 'weather' ? '🌤️' :
                   update.type === 'transport' ? '🚗' :
                   '⚠️'}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{update.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>{update.location}</span>
                    <span>•</span>
                    <span>{update.date}</span>
                    <span>•</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      update.priority === 'high' ? 'bg-red-100 text-red-700' :
                      update.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {update.priority} priority
                    </span>
                  </div>
                </div>
              </div>
              <span className="text-sm text-gray-500">{update.createdAt}</span>
            </div>

            {update.image && (
              <div className="mb-4">
                <img 
                  src={update.image} 
                  alt={update.title}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
            )}

            <p className="text-gray-600 mb-4">{update.content}</p>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center">
                  <Eye className="h-4 w-4 mr-1" />
                  <span>{update.views} views</span>
                </div>
                <div className="flex items-center">
                  <Heart className="h-4 w-4 mr-1" />
                  <span>{update.likes} likes</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return renderOverview();
      case 'profile':
        return renderProfile();
      case 'marketing':
        return renderMarketing();
      case 'updates':
        return renderUpdates();
      default:
        return renderOverview();
    }
  };

  const handleEditMarketingPost = (post: MarketingPost) => {
    setEditingPost(post);
    setNewMarketingPost({
      title: post.title,
      description: post.description,
      images: post.images,
      category: post.category,
      price: post.price || '',
      location: post.location,
      contact: post.contact,
      businessName: post.businessName,
      isActive: post.isActive
    });
    setShowCreateMarketing(true);
  };

  const handleDeleteMarketingPost = async (postId: string) => {
    if (!confirm('Are you sure you want to delete this marketing post?')) {
      return;
    }

    try {
      // Note: You'll need to implement deleteMarketingPost in providerService
      // await deleteMarketingPost(postId);
      
      // For now, remove from local state
      setMarketingPosts(prev => prev.filter(post => post.id !== postId));
      setAllMarketingPosts(prev => prev.filter(post => post.id !== postId));
      
      alert('Marketing post deleted successfully!');
    } catch (error) {
      console.error('Error deleting marketing post:', error);
      alert('Failed to delete marketing post. Please try again.');
    }
  };

  const handleEditTouristUpdate = (update: TouristUpdate) => {
    setEditingUpdate(update);
    setNewTouristUpdate({
      title: update.title,
      content: update.content,
      type: update.type,
      location: update.location,
      date: update.date,
      priority: update.priority,
      image: update.image,
      provider: update.provider,
      providerType: update.providerType
    });
    setShowCreateUpdate(true);
  };

  const handleDeleteTouristUpdate = async (updateId: string) => {
    if (!confirm('Are you sure you want to delete this tourist update?')) {
      return;
    }

    try {
      // Note: You'll need to implement deleteTouristUpdate in providerService
      // await deleteTouristUpdate(updateId);
      
      // For now, remove from local state
      setTouristUpdates(prev => prev.filter(update => update.id !== updateId));
      
      alert('Tourist update deleted successfully!');
    } catch (error) {
      console.error('Error deleting tourist update:', error);
      alert('Failed to delete tourist update. Please try again.');
    }
  };

  const handleCreateMarketingPost = async () => {
    if (!newMarketingPost.title || !newMarketingPost.description || !newMarketingPost.location) {
      alert('Please fill in all required fields');
      return;
    }

    if (!currentUser) {
      alert('You must be logged in to create a marketing post');
      return;
    }

    if (!currentUser || !userProfile) {
      alert('You must be logged in to create a post');
      return;
    }

    setPostLoading(true);
    try {
      // Reload marketing posts to show the new post immediately
      const updatedPosts = await getAllMarketingPosts();
      setMarketingPosts(updatedPosts);
      const postData = {
        ...newMarketingPost,
        businessName: businessProfile.businessName,
        images: newMarketingPost.images.filter(img => img.trim() !== ''),
        contact: newMarketingPost.contact || businessProfile.phone
      };

      if (editingPost) {
        // Note: You'll need to implement updateMarketingPost in providerService
        // await updateMarketingPost(editingPost.id, newMarketingPost);
        
        // For now, update local state
        setMarketingPosts(prev => prev.map(post => 
          post.id === editingPost.id 
            ? { ...post, ...newMarketingPost, createdAt: post.createdAt }
            : post
        ));
        setAllMarketingPosts(prev => prev.map(post => 
          post.id === editingPost.id 
            ? { ...post, ...newMarketingPost, createdAt: post.createdAt }
            : post
        ));
        
        alert('Marketing post updated successfully! 🎉');
      } else {
        await createMarketingPost(newMarketingPost, currentUser.uid);
        
        // Reload marketing posts
        const updatedMarketingPosts = await getAllMarketingPosts();
        const providerPosts = updatedMarketingPosts.filter(post => post.authorId === currentUser.uid);
        setMarketingPosts(prevPosts => {
          const mockPosts = prevPosts.filter(post => post.id.startsWith('mock-'));
          return [...providerPosts, ...mockPosts];
        });
        setAllMarketingPosts(updatedMarketingPosts);
        
        alert('Marketing post created successfully! 🎉');
      }
      
      setNewMarketingPost({
        title: '',
        description: '',
        category: 'service',
        price: '',
        location: '',
        contact: '',
        images: ['']
      });
      setShowCreatePost(false);
      setEditingPost(null);
      console.error('Error creating marketing post:', error);
      alert(`Failed to ${editingPost ? 'update' : 'create'} marketing post. Please try again.`);
    } finally {
      setPostLoading(false);
    }
  };

  const handleCreateTouristUpdate = async () => {
    if (!newTouristUpdate.title || !newTouristUpdate.content || !newTouristUpdate.location || !newTouristUpdate.date) {
      alert('Please fill in all required fields');
      return;
    }

    if (!currentUser) {
      alert('You must be logged in to create a tourist update');
      return;
    }

    if (!currentUser || !userProfile) {
      alert('You must be logged in to create an update');
      return;
    }

    setUpdateLoading(true);
    try {
      if (editingUpdate) {
        // Note: You'll need to implement updateTouristUpdate in providerService
        // await updateTouristUpdate(editingUpdate.id, updateData);
        
        // For now, update local state
        const updateData = {
          ...newTouristUpdate,
          provider: businessProfile.businessName,
          providerType: businessProfile.category
        };
        
        setTouristUpdates(prev => prev.map(update => 
          update.id === editingUpdate.id 
            ? { ...update, ...updateData, createdAt: update.createdAt }
            : update
        ));
        
        alert('Tourist update updated successfully! 🎉');
      } else {
        const updateData = {
          ...newTouristUpdate,
          provider: businessProfile.businessName,
          providerType: businessProfile.category
        };

        await createTouristUpdate(updateData, currentUser.uid);
        
        // Reload tourist updates to show the new update immediately
        const allUpdates = await getAllTouristUpdates();
        const providerUpdates = allUpdates.filter(update => update.authorId === currentUser.uid);
        setTouristUpdates(prevUpdates => {
          const mockUpdates = prevUpdates.filter(update => update.id.startsWith('mock-'));
          return [...providerUpdates, ...mockUpdates];
        });
        
        alert('Tourist update created successfully! 🎉');
      }
      
      // Reload tourist updates
      const allUpdates = await getAllTouristUpdates();
      const providerUpdates = allUpdates.filter(update => update.authorId === currentUser.uid);
      setTouristUpdates(prevUpdates => {
        const mockUpdates = prevUpdates.filter(update => update.id.startsWith('mock-'));
        return [...allUpdates, ...mockUpdates];
      });

      // Reset form
      setNewTouristUpdate({
        title: '',
        content: '',
        type: 'event',
        location: '',
        date: '',
        priority: 'medium',
        image: ''
      });
      setShowCreateUpdate(false);
    } catch (error) {
      console.error('Error creating tourist update:', error);
      alert(`Failed to ${editingUpdate ? 'update' : 'create'} tourist update. Please try again.`);
    } finally {
      setUpdateLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-green-50 flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-amber-700">Provider Dashboard</h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <nav className="mt-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center px-6 py-3 text-left transition-colors duration-200
                  ${activeSection === item.id 
                    ? 'bg-amber-50 text-amber-700 border-r-4 border-amber-700' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }
                `}
              >
                <Icon className="h-5 w-5 mr-3" />
                {item.label}
              </button>
            );
          })}
          
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-6 py-3 text-left text-red-600 hover:bg-red-50 transition-colors duration-200 mt-4 border-t border-gray-200"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0">
        {/* Mobile Header */}
        <div className="lg:hidden bg-white shadow-sm border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-gray-600 hover:text-gray-900"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900 capitalize">
              {activeSection.replace('-', ' ')}
            </h1>
            <div className="w-6"></div>
          </div>
        </div>

        {/* Content Area */}
        <div className="p-6">
          {renderContent()}
        </div>
      </div>

      {/* Create Marketing Post Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Create Marketing Post</h2>
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={newMarketingPost.title}
                  onChange={(e) => setNewMarketingPost(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter post title..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                <select
                  value={newMarketingPost.category}
                  onChange={(e) => setNewMarketingPost(prev => ({ ...prev, category: e.target.value as any }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="service">Service</option>
                  <option value="product">Product</option>
                  <option value="shop">Shop</option>
                  <option value="offer">Special Offer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                <textarea
                  value={newMarketingPost.description}
                  onChange={(e) => setNewMarketingPost(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your service/product..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price</label>
                  <input
                    type="text"
                    value={newMarketingPost.price}
                    onChange={(e) => setNewMarketingPost(prev => ({ ...prev, price: e.target.value }))}
                    placeholder="e.g., ₹1,500 per person"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact</label>
                  <input
                    type="text"
                    value={newMarketingPost.contact}
                    onChange={(e) => setNewMarketingPost(prev => ({ ...prev, contact: e.target.value }))}
                    placeholder="Phone number or email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
                <input
                  type="text"
                  value={newMarketingPost.location}
                  onChange={(e) => setNewMarketingPost(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="Where is this service/product available?"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image URL (Optional)</label>
                <input
                  type="url"
                  value={newMarketingPost.images[0] || ''}
                  onChange={(e) => setNewMarketingPost(prev => ({ ...prev, images: [e.target.value] }))}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateMarketingPost}
                  disabled={postLoading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {postLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    'Create Post'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Tourist Update Modal */}
      {showCreateUpdate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Post Tourist Update</h2>
                <button
                  onClick={() => setShowCreateUpdate(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={newTouristUpdate.title}
                  onChange={(e) => setNewTouristUpdate(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter update title..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Type *</label>
                  <select
                    value={newTouristUpdate.type}
                    onChange={(e) => setNewTouristUpdate(prev => ({ ...prev, type: e.target.value as any }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="event">Event</option>
                    <option value="festival">Festival</option>
                    <option value="weather">Weather Alert</option>
                    <option value="transport">Transport Update</option>
                    <option value="safety">Safety Notice</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority *</label>
                  <select
                    value={newTouristUpdate.priority}
                    onChange={(e) => setNewTouristUpdate(prev => ({ ...prev, priority: e.target.value as any }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Content *</label>
                <textarea
                  value={newTouristUpdate.content}
                  onChange={(e) => setNewTouristUpdate(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Write your update content..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
                  <input
                    type="text"
                    value={newTouristUpdate.location}
                    onChange={(e) => setNewTouristUpdate(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="Where does this apply?"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                  <input
                    type="date"
                    value={newTouristUpdate.date}
                    onChange={(e) => setNewTouristUpdate(prev => ({ ...prev, date: e.target.value }))}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image URL (Optional)</label>
                <input
                  type="url"
                  value={newTouristUpdate.image}
                  onChange={(e) => setNewTouristUpdate(prev => ({ ...prev, image: e.target.value }))}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowCreateUpdate(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateTouristUpdate}
                  disabled={updateLoading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg hover:from-amber-700 hover:to-orange-700 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {updateLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    'Post Update'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}