import React, { useState, useEffect } from 'react';
import { 
  Store, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Clock, 
  Star, 
  Eye, 
  Heart, 
  Share2, 
  X,
  Calendar,
  Package,
  Users,
  Award,
  ExternalLink,
  Navigation,
  Filter,
  Search,
  ChevronDown,
  Camera,
  Tag,
  TrendingUp,
  Copy,
  CheckCircle,
  Plus,
  Minus,
  CreditCard,
  Send,
  AlertCircle,
  Info
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { 
  getAllBusinessProfiles, 
  createBooking, 
  BusinessProfile,
  getAllMarketingPosts,
  MarketingPost
} from '../services/providerService';

// Mock business profiles for demonstration
const mockBusinessProfiles: BusinessProfile[] = [
  {
    id: 'mock-1',
    businessName: 'Jharkhand Heritage Tours',
    ownerName: 'Rajesh Kumar Singh',
    category: 'Tour & Travel Services',
    description: 'Authentic Jharkhand tourism experiences with local expertise. We specialize in tribal culture tours, waterfall expeditions, and spiritual journeys across Jharkhand.',
    address: 'Main Road, Ranchi, Jharkhand 834001',
    phone: '+91-9876543210',
    email: 'info@jharkhandheritage.com',
    website: 'www.jharkhandheritage.com',
    openingHours: '9:00 AM - 7:00 PM (Mon-Sat)',
    services: ['Guided Tours', 'Transportation', 'Accommodation', 'Cultural Programs', 'Adventure Activities'],
    images: [
      'https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg',
      'https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg'
    ],
    rating: 4.8,
    totalReviews: 156,
    established: '2018',
    license: 'JH-TOUR-2018-001234',
    featured: true,
    verified: true,
    priceRange: '₹1,500 - ₹5,000',
    specialties: ['Tribal Culture', 'Waterfall Tours', 'Spiritual Journeys'],
    authorId: 'mock-provider-1',
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'mock-2',
    businessName: 'Tribal Handicrafts Emporium',
    ownerName: 'Sunita Devi',
    category: 'Handicrafts & Souvenirs',
    description: 'Authentic tribal handicrafts, handwoven textiles, and traditional jewelry. Direct from local artisans supporting tribal communities.',
    address: 'Main Bazaar, Ranchi, Jharkhand 834001',
    phone: '+91-9876543211',
    email: 'info@tribalcrafts.com',
    website: 'www.tribalcrafts.com',
    openingHours: '10:00 AM - 8:00 PM (Daily)',
    services: ['Handicrafts', 'Textiles', 'Jewelry', 'Home Decor', 'Souvenirs'],
    images: [
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      'https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg'
    ],
    rating: 4.6,
    totalReviews: 89,
    established: '2020',
    license: 'JH-CRAFT-2020-005678',
    featured: false,
    verified: true,
    priceRange: '₹200 - ₹2,000',
    specialties: ['Dokra Art', 'Bamboo Crafts', 'Tribal Jewelry', 'Handwoven Textiles'],
    authorId: 'mock-provider-2',
    createdAt: new Date('2024-01-10')
  },
  {
    id: 'mock-3',
    businessName: 'Ranchi Food Paradise',
    ownerName: 'Amit Kumar',
    category: 'Restaurant & Food',
    description: 'Traditional Jharkhandi cuisine with modern presentation. Experience authentic tribal flavors and local delicacies in a comfortable setting.',
    address: 'Station Road, Ranchi, Jharkhand 834001',
    phone: '+91-9876543212',
    email: 'info@ranchifood.com',
    website: 'www.ranchifoodparadise.com',
    openingHours: '11:00 AM - 11:00 PM (Daily)',
    services: ['Dine-in', 'Takeaway', 'Home Delivery', 'Catering', 'Cultural Dining'],
    images: [
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
      'https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg'
    ],
    rating: 4.4,
    totalReviews: 234,
    established: '2019',
    license: 'JH-REST-2019-009876',
    featured: true,
    verified: true,
    priceRange: '₹300 - ₹800',
    specialties: ['Dhuska', 'Rugra', 'Handia', 'Tribal Thali', 'Local Sweets'],
    authorId: 'mock-provider-3',
    createdAt: new Date('2024-01-08')
  },
  {
    id: 'mock-4',
    businessName: 'Adventure Sports Jharkhand',
    ownerName: 'Vikash Singh',
    category: 'Adventure & Sports',
    description: 'Thrilling adventure activities across Jharkhand. Rock climbing, trekking, river rafting, and wildlife safaris with professional guides.',
    address: 'Netarhat Road, Ranchi, Jharkhand 834002',
    phone: '+91-9876543213',
    email: 'info@adventurejharkhand.com',
    website: 'www.adventurejharkhand.com',
    openingHours: '6:00 AM - 6:00 PM (Daily)',
    services: ['Rock Climbing', 'Trekking', 'River Rafting', 'Wildlife Safari', 'Camping'],
    images: [
      'https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg',
      'https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg'
    ],
    rating: 4.7,
    totalReviews: 145,
    established: '2021',
    license: 'JH-ADV-2021-012345',
    featured: false,
    verified: true,
    priceRange: '₹1,000 - ₹3,500',
    specialties: ['Professional Guides', 'Safety Equipment', 'Group Activities', 'Photography'],
    authorId: 'mock-provider-4',
    createdAt: new Date('2024-01-05')
  },
  {
    id: 'mock-5',
    businessName: 'Heritage Stay Ranchi',
    ownerName: 'Priya Sharma',
    category: 'Accommodation',
    description: 'Comfortable accommodation with traditional Jharkhandi hospitality. Clean rooms, local cuisine, and cultural programs for tourists.',
    address: 'Civil Lines, Ranchi, Jharkhand 834001',
    phone: '+91-9876543214',
    email: 'info@heritagestay.com',
    website: 'www.heritagestayranchi.com',
    openingHours: '24/7 Reception',
    services: ['Accommodation', 'Restaurant', 'Cultural Programs', 'Tour Booking', 'Transportation'],
    images: [
      'https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg',
      'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg'
    ],
    rating: 4.3,
    totalReviews: 198,
    established: '2017',
    license: 'JH-HOTEL-2017-067890',
    featured: true,
    verified: true,
    priceRange: '₹1,200 - ₹4,000',
    specialties: ['Traditional Decor', 'Local Cuisine', 'Cultural Shows', 'Tour Assistance'],
    authorId: 'mock-provider-5',
    createdAt: new Date('2024-01-03')
  }
];
interface BookingForm {
  serviceType: string;
  bookingDate: string;
  numberOfPeople: number;
  specialRequests: string;
}

const categories = [
  { id: 'all', label: 'All Categories', color: 'bg-gray-100 text-gray-700' },
  { id: 'Tour & Travel Services', label: 'Tours & Travel', color: 'bg-blue-100 text-blue-700' },
  { id: 'Handicrafts & Souvenirs', label: 'Handicrafts', color: 'bg-purple-100 text-purple-700' },
  { id: 'Restaurant & Food', label: 'Food & Dining', color: 'bg-red-100 text-red-700' },
  { id: 'Adventure & Sports', label: 'Adventure', color: 'bg-green-100 text-green-700' },
  { id: 'Accommodation', label: 'Hotels & Stay', color: 'bg-yellow-100 text-yellow-700' },
  { id: 'Cultural Services', label: 'Cultural', color: 'bg-pink-100 text-pink-700' }
];

export default function LocalMarketplace() {
  const { currentUser } = useAuth();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedBusiness, setSelectedBusiness] = useState<BusinessProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'reviews' | 'name'>('rating');
  const [likedBusinesses, setLikedBusinesses] = useState<Set<string>>(new Set());
  const [businesses, setBusinesses] = useState<BusinessProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedNumber, setCopiedNumber] = useState<string>('');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    serviceType: '',
    bookingDate: '',
    numberOfPeople: 1,
    specialRequests: ''
  });
  const [bookingLoading, setBookingLoading] = useState(false);
  const [marketingPosts, setMarketingPosts] = useState<MarketingPost[]>([]);

  // Load businesses from Firestore
  useEffect(() => {
    const loadBusinesses = async () => {
      try {
        setLoading(true);
        const fetchedBusinesses = await getAllBusinessProfiles();
        const fetchedMarketingPosts = await getAllMarketingPosts();
        
        if (fetchedBusinesses.length > 0) {
          // Show real businesses with some mock data for demonstration
          setBusinesses([...fetchedBusinesses, ...mockBusinessProfiles]);
        } else {
          // If no real businesses, show mock data only
          setBusinesses(mockBusinessProfiles);
        }
        
        // Store marketing posts for display
        setMarketingPosts(fetchedMarketingPosts);
      } catch (error) {
        console.error('Error loading businesses:', error);
        // If Firestore fails, show mock data
        setBusinesses(mockBusinessProfiles);
      } finally {
        setLoading(false);
      }
    };

    loadBusinesses();
  }, []);

  const filteredBusinesses = businesses.filter(business => {
    const matchesCategory = activeFilter === 'all' || business.category === activeFilter;
    const matchesSearch = business.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         business.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         business.services.some(service => service.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const sortedBusinesses = [...filteredBusinesses].sort((a, b) => {
    switch (sortBy) {
      case 'reviews':
        return b.totalReviews - a.totalReviews;
      case 'name':
        return a.businessName.localeCompare(b.businessName);
      default: // rating
        return b.rating - a.rating;
    }
  });

  const handleLike = (businessId: string) => {
    setLikedBusinesses(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(businessId)) {
        newLiked.delete(businessId);
      } else {
        newLiked.add(businessId);
      }
      return newLiked;
    });
  };

  const openGoogleMaps = (address: string) => {
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNumber(text);
      setTimeout(() => setCopiedNumber(''), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const handleBookingSubmit = async () => {
    if (!currentUser || !selectedBusiness) {
      alert('Please log in to make a booking');
      return;
    }

    if (!bookingForm.serviceType || !bookingForm.bookingDate) {
      alert('Please fill in all required fields');
      return;
    }

    setBookingLoading(true);
    try {
      // Calculate total amount (mock calculation)
      const basePrice = 1500; // Base price per person
      const totalAmount = basePrice * bookingForm.numberOfPeople;

      await createBooking({
        businessId: selectedBusiness.id,
        businessName: selectedBusiness.businessName,
        userName: currentUser.email?.split('@')[0] || 'User',
        userEmail: currentUser.email || '',
        serviceType: bookingForm.serviceType,
        bookingDate: new Date(bookingForm.bookingDate),
        numberOfPeople: bookingForm.numberOfPeople,
        totalAmount,
        specialRequests: bookingForm.specialRequests
      }, currentUser.uid);

      alert('Booking request submitted successfully! The provider will contact you soon.');
      setShowBookingModal(false);
      setBookingForm({
        serviceType: '',
        bookingDate: '',
        numberOfPeople: 1,
        specialRequests: ''
      });
    } catch (error) {
      console.error('Error creating booking:', error);
      alert('Failed to submit booking. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <p className="text-gray-600 mt-4">Loading marketplace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Mock Data Notice */}
      <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <Info className="h-5 w-5 text-yellow-600" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Demo Content Notice
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>
                The businesses shown below include demonstration data for testing purposes. 
                Real provider businesses will appear here once they register and create their profiles.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
          <Store className="h-8 w-8 mr-3 text-green-600" />
          Local Marketplace
        </h1>
        <p className="text-gray-600 mb-6">Discover authentic local businesses, services, and experiences in Jharkhand</p>
        
        {/* Search and Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search businesses, services..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Sort Options */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Sort by:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="rating">Highest Rated</option>
                <option value="reviews">Most Reviews</option>
                <option value="name">Name (A-Z)</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
        
        {/* Category Filters */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <Filter className="h-5 w-5 text-gray-500 flex-shrink-0" />
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`
                px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap
                ${activeFilter === category.id 
                  ? category.color + ' shadow-md transform scale-105' 
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }
              `}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{businesses.length}</div>
            <div className="text-sm text-gray-600">Total Businesses</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {businesses.filter(b => b.verified).length}
            </div>
            <div className="text-sm text-gray-600">Verified</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {businesses.filter(b => b.featured).length}
            </div>
            <div className="text-sm text-gray-600">Featured</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{marketingPosts.length}</div>
            <div className="text-sm text-gray-600">Marketing Posts</div>
          </div>
        </div>
      </div>

      {/* Marketing Posts Section */}
      {marketingPosts.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Package className="h-6 w-6 mr-2 text-purple-600" />
            Latest Marketing Posts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {marketingPosts.slice(0, 6).map(post => (
              <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="bg-purple-100 border-b border-purple-200 px-4 py-2">
                  <div className="flex items-center text-purple-800">
                    <Tag className="h-4 w-4 mr-2" />
                    <span className="text-xs font-medium">MARKETING POST</span>
                  </div>
                </div>
                
                {post.images && post.images[0] && (
                  <img 
                    src={post.images[0]} 
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      post.category === 'shop' ? 'bg-blue-100 text-blue-700' :
                      post.category === 'service' ? 'bg-green-100 text-green-700' :
                      post.category === 'product' ? 'bg-purple-100 text-purple-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {post.category.toUpperCase()}
                    </span>
                    {post.price && (
                      <span className="font-bold text-green-600">{post.price}</span>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{post.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{post.description}</p>
                  
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="truncate">{post.location}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">By: {post.businessName}</span>
                    <div className="flex items-center space-x-2">
                      <Eye className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-500">{post.views}</span>
                    </div>
                  </div>
                  
                  {post.contact && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <button
                        onClick={() => window.open(`tel:${post.contact}`, '_self')}
                        className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
                      >
                        Contact: {post.contact}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Business Cards Grid */}
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
        <Store className="h-6 w-6 mr-2 text-green-600" />
        Local Businesses
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedBusinesses.map(business => (
          <div key={business.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer">
            {/* Mock Data Badge */}
            {business.id.startsWith('mock-') && (
              <div className="bg-yellow-100 border-b border-yellow-200 px-4 py-2">
                <div className="flex items-center text-yellow-800">
                  <Info className="h-4 w-4 mr-2" />
                  <span className="text-xs font-medium">DEMO BUSINESS</span>
                </div>
              </div>
            )}
            
            {/* Business Image */}
            <div className="relative">
              <img 
                src={business.images[0] || 'https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg'} 
                alt={business.businessName}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4 flex items-center space-x-2">
                {business.featured && (
                  <span className="px-2 py-1 bg-yellow-500 text-white rounded-full text-xs font-medium flex items-center">
                    <Award className="h-3 w-3 mr-1" />
                    Featured
                  </span>
                )}
                {business.verified && (
                  <span className="px-2 py-1 bg-green-500 text-white rounded-full text-xs font-medium flex items-center">
                    <Users className="h-3 w-3 mr-1" />
                    Verified
                  </span>
                )}
              </div>
              <div className="absolute top-4 right-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleLike(business.id);
                  }}
                  className={`p-2 rounded-full transition-colors ${
                    likedBusinesses.has(business.id) 
                      ? 'bg-red-500 text-white' 
                      : 'bg-white/80 text-gray-600 hover:bg-white'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${likedBusinesses.has(business.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-lg">
                <p className="text-sm font-medium">{business.priceRange}</p>
              </div>
            </div>

            {/* Business Info */}
            <div className="p-6" onClick={() => setSelectedBusiness(business)}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{business.businessName}</h3>
                  <p className="text-sm text-gray-600">{business.category}</p>
                </div>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  <span className="text-sm font-medium text-gray-900">{business.rating}</span>
                  <span className="text-xs text-gray-500 ml-1">({business.totalReviews})</span>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{business.description}</p>

              <div className="flex items-center text-sm text-gray-500 mb-3">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="truncate">{business.address}</span>
              </div>

              {/* Services Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {business.services.slice(0, 3).map((service, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                    {service}
                  </span>
                ))}
                {business.services.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                    +{business.services.length - 3} more
                  </span>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(`tel:${business.phone}`, '_self');
                    }}
                    className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                    title="Call"
                  >
                    <Phone className="h-4 w-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openGoogleMaps(business.address);
                    }}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Directions"
                  >
                    <Navigation className="h-4 w-4" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      // Share functionality
                    }}
                    className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                    title="Share"
                  >
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={() => setSelectedBusiness(business)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Business Detail Modal */}
      {selectedBusiness && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="relative">
              <img 
                src={selectedBusiness.images[0] || 'https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg'} 
                alt={selectedBusiness.businessName}
                className="w-full h-64 object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedBusiness(null)}
                className="absolute top-4 right-4 p-2 bg-white rounded-full text-gray-600 hover:text-gray-800 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
              <div className="absolute bottom-4 left-4 flex items-center space-x-2">
                {selectedBusiness.featured && (
                  <span className="px-3 py-1 bg-yellow-500 text-white rounded-full text-sm font-medium flex items-center">
                    <Award className="h-4 w-4 mr-1" />
                    Featured Business
                  </span>
                )}
                {selectedBusiness.verified && (
                  <span className="px-3 py-1 bg-green-500 text-white rounded-full text-sm font-medium flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    Verified Provider
                  </span>
                )}
              </div>
            </div>

            <div className="p-8">
              {/* Business Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedBusiness.businessName}</h2>
                  <p className="text-lg text-gray-600 mb-2">{selectedBusiness.category}</p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Star className="h-5 w-5 text-yellow-500 mr-1" />
                      <span className="font-medium text-gray-900">{selectedBusiness.rating}</span>
                      <span className="text-gray-500 ml-1">({selectedBusiness.totalReviews} reviews)</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600">Est. {selectedBusiness.established}</span>
                    <span className="text-gray-400">•</span>
                    <span className="font-medium text-green-600">{selectedBusiness.priceRange}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleLike(selectedBusiness.id)}
                  className={`p-3 rounded-full transition-colors ${
                    likedBusinesses.has(selectedBusiness.id) 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`h-6 w-6 ${likedBusinesses.has(selectedBusiness.id) ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Business Description */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">About</h3>
                <p className="text-gray-700 leading-relaxed">{selectedBusiness.description}</p>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Phone className="h-5 w-5 text-green-600 mr-3" />
                      <span className="text-gray-700">{selectedBusiness.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-5 w-5 text-blue-600 mr-3" />
                      <span className="text-gray-700">{selectedBusiness.email}</span>
                    </div>
                    <div className="flex items-center">
                      <Globe className="h-5 w-5 text-purple-600 mr-3" />
                      <a href={`https://${selectedBusiness.website}`} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
                        {selectedBusiness.website}
                      </a>
                    </div>
                    <div className="flex items-start">
                      <MapPin className="h-5 w-5 text-red-600 mr-3 mt-1" />
                      <span className="text-gray-700">{selectedBusiness.address}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-orange-600 mr-3" />
                      <span className="text-gray-700">{selectedBusiness.openingHours}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Business Details</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Users className="h-5 w-5 text-blue-600 mr-3" />
                      <span className="text-gray-700">Owner: {selectedBusiness.ownerName}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-5 w-5 text-green-600 mr-3" />
                      <span className="text-gray-700">Established: {selectedBusiness.established}</span>
                    </div>
                    <div className="flex items-center">
                      <Package className="h-5 w-5 text-purple-600 mr-3" />
                      <span className="text-gray-700">License: {selectedBusiness.license}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Services */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Services Offered</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedBusiness.services.map((service, index) => (
                    <span key={index} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* Specialties */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Specialties</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedBusiness.specialties.map((specialty, index) => (
                    <span key={index} className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => window.open(`tel:${selectedBusiness.phone}`, '_self')}
                  className="flex-1 min-w-[200px] px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now
                </button>
                <button
                  onClick={() => openGoogleMaps(selectedBusiness.address)}
                  className="flex-1 min-w-[200px] px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center"
                >
                  <Navigation className="h-5 w-5 mr-2" />
                  Get Directions
                </button>
                <button
                  onClick={() => setShowBookingModal(true)}
                  className="flex-1 min-w-[200px] px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium flex items-center justify-center"
                >
                  <Calendar className="h-5 w-5 mr-2" />
                  Book Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && selectedBusiness && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Book Service</h2>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <p className="text-gray-600 mt-2">{selectedBusiness.businessName}</p>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Service Type *</label>
                <select
                  value={bookingForm.serviceType}
                  onChange={(e) => setBookingForm(prev => ({ ...prev, serviceType: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Select a service</option>
                  {selectedBusiness.services.map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Booking Date *</label>
                <input
                  type="date"
                  value={bookingForm.bookingDate}
                  onChange={(e) => setBookingForm(prev => ({ ...prev, bookingDate: e.target.value }))}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of People</label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setBookingForm(prev => ({ ...prev, numberOfPeople: Math.max(1, prev.numberOfPeople - 1) }))}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="text-lg font-medium w-12 text-center">{bookingForm.numberOfPeople}</span>
                  <button
                    onClick={() => setBookingForm(prev => ({ ...prev, numberOfPeople: prev.numberOfPeople + 1 }))}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Special Requests</label>
                <textarea
                  value={bookingForm.specialRequests}
                  onChange={(e) => setBookingForm(prev => ({ ...prev, specialRequests: e.target.value }))}
                  placeholder="Any special requirements or requests..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                />
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Estimated Total:</span>
                  <span className="text-xl font-bold text-purple-600">
                    ₹{(1500 * bookingForm.numberOfPeople).toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Final price will be confirmed by the provider</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBookingSubmit}
                  disabled={bookingLoading}
                  className="flex-1 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {bookingLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Submit Booking
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {sortedBusinesses.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🏪</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No businesses found</h3>
          <p className="text-gray-500 mb-6">
            {businesses.length === 0 
              ? 'No businesses have been registered yet. Check back later!' 
              : 'Try adjusting your search or filter criteria'
            }
          </p>
          <button
            onClick={() => {
              setActiveFilter('all');
              setSearchQuery('');
            }}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-200 shadow-lg"
          >
            View All Businesses
          </button>
        </div>
      )}
    </div>
  );
}