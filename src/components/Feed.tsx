import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { createPost, getAllPosts, Post as FirestorePost } from '../services/postService';
import { Heart, MessageCircle, Share2, MapPin, Filter, Plus, X, Camera, Image, Sparkles, Send, Bookmark, BookmarkCheck, Eye, ThumbsUp, Award, Zap, Palette, Volume2, VolumeX } from 'lucide-react';

interface Post {
  id: string;
  title: string;
  location: string;
  image: string;
  description: string;
  category: string;
  likes: number;
  comments: number;
  author: string;
  timeAgo: string;
  isUserPost?: boolean;
  isLiked?: boolean;
  isSaved?: boolean;
  isEnhanced?: boolean;
  enhancementType?: 'ai-description' | 'location-tags' | 'hashtags' | 'translation' | 'mood-music';
}

interface NewPost {
  title: string;
  location: string;
  description: string;
  category: string;
  image: string;
}

interface Enhancement {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  mockResult: string;
}

const posts: Post[] = [
  // User's posts (mock data)
  {
    id: 'user-1',
    title: 'My Amazing Trip to Hundru Falls',
    location: 'Hundru Falls, Ranchi',
    image: 'https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg',
    description: 'Just visited the breathtaking Hundru Falls! The 98-meter cascade was absolutely spectacular. Perfect weather for photography and the trek down was adventurous. Highly recommend visiting during winter months for the best experience! 📸✨',
    category: 'waterfalls',
    likes: 45,
    comments: 12,
    author: 'You',
    timeAgo: '2 hours ago',
    isUserPost: true,
    isLiked: true,
    isSaved: false,
    isEnhanced: true,
    enhancementType: 'ai-description'
  },
  {
    id: 'user-2',
    title: 'Spiritual Journey at Baidyanath Temple',
    location: 'Deoghar, Jharkhand',
    image: 'https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg',
    description: 'Visited one of the 12 Jyotirlingas today. The spiritual energy here is incredible! Early morning aarti was a divine experience. The temple architecture is stunning and the devotion of pilgrims is inspiring. 🙏 #Blessed #Spirituality #Jharkhand',
    category: 'temples',
    likes: 67,
    comments: 23,
    author: 'You',
    timeAgo: '1 day ago',
    isUserPost: true,
    isLiked: true,
    isSaved: true,
    isEnhanced: true,
    enhancementType: 'hashtags'
  },
  // Existing posts
  {
    id: '1',
    title: 'Ancient Jagannath Temple',
    location: 'Ranchi, Jharkhand',
    image: 'https://tse3.mm.bing.net/th/id/OIP.x9UKyNL1E0_lkAwIBGzMxAHaFi?pid=Api&P=0&h=180',
    description: 'A magnificent temple showcasing traditional architecture and spiritual serenity.',
    category: 'temples',
    likes: 245,
    comments: 32,
    author: 'Priya Sharma',
    timeAgo: '2 hours ago',
    isLiked: false,
    isSaved: false
  },
  {
    id: '2',
    title: 'Sacred Baidyanath Temple',
    location: 'Deoghar, Jharkhand',
    image: 'https://tse2.mm.bing.net/th/id/OIP.jEgirFuy-6Fms7p_LV2b9wHaFj?pid=Api&P=0&h=180',
    description: 'One of the twelve Jyotirlingas, a must-visit pilgrimage destination.',
    category: 'temples',
    likes: 189,
    comments: 28,
    author: 'Rajesh Kumar',
    timeAgo: '4 hours ago',
    isLiked: false,
    isSaved: true
  },
  {
    id: '3',
    title: 'Majestic Shiva Temple',
    location: 'Jamshedpur, Jharkhand',
    image: 'https://tse1.mm.bing.net/th/id/OIP.YGpARAjN_XrtWOWmDPvC2AHaEK?pid=Api&P=0&h=180',
    description: 'Beautiful temple architecture with intricate carvings and peaceful ambiance.',
    category: 'temples',
    likes: 156,
    comments: 19,
    author: 'Anita Devi',
    timeAgo: '6 hours ago',
    isLiked: true,
    isSaved: false
  },
  {
    id: '4',
    title: 'Historic Temple Complex',
    location: 'Hazaribagh, Jharkhand',
    image: 'https://tse2.mm.bing.net/th/id/OIP.r41plgRjQz6yE-3-aJaZbwHaEF?pid=Api&P=0&h=180',
    description: 'Ancient temple complex with rich history and cultural significance.',
    category: 'temples',
    likes: 203,
    comments: 25,
    author: 'Vikram Singh',
    timeAgo: '8 hours ago',
    isLiked: false,
    isSaved: false
  },
  // Mountains
  {
    id: '5',
    title: 'Parasnath Hills Trek',
    location: 'Giridih, Jharkhand',
    image: 'https://tse2.mm.bing.net/th/id/OIP.X4Xs0L0lt-wwnw8Tvwb81wHaEK?pid=Api&P=0&h=180',
    description: 'Highest peak in Jharkhand offering breathtaking views and spiritual significance.',
    category: 'mountains',
    likes: 312,
    comments: 45,
    author: 'Adventure Seeker',
    timeAgo: '1 day ago',
    isLiked: false,
    isSaved: true
  },
  {
    id: '6',
    title: 'Scenic Mountain Range',
    location: 'Netarhat, Jharkhand',
    image: 'https://tse1.mm.bing.net/th/id/OIP.JGJsrct8rxo6P-xdoNaZVAHaE6?pid=Api&P=0&h=180',
    description: 'Queen of Chotanagpur with stunning sunrise and sunset views.',
    category: 'mountains',
    likes: 278,
    comments: 38,
    author: 'Nature Lover',
    timeAgo: '1 day ago',
    isLiked: true,
    isSaved: false
  },
  {
    id: '7',
    title: 'Majestic Hill Station',
    location: 'Dalma Hills, Jharkhand',
    image: 'https://tse1.mm.bing.net/th/id/OIP.pnbyOAxcLoaL6XpVMg-nyQHaEW?pid=Api&P=0&h=180',
    description: 'Perfect destination for trekking and wildlife spotting.',
    category: 'mountains',
    likes: 195,
    comments: 22,
    author: 'Trekking Guide',
    timeAgo: '2 days ago',
    isLiked: false,
    isSaved: false
  },
  // Waterfalls
  {
    id: '8',
    title: 'Magnificent Hundru Falls',
    location: 'Ranchi, Jharkhand',
    image: 'https://tse4.mm.bing.net/th/id/OIP.ohThqZBkO-sOM64BraXl0QHaFj?pid=Api&P=0&h=180',
    description: 'Spectacular 98-meter waterfall, perfect for photography and relaxation.',
    category: 'waterfalls',
    likes: 456,
    comments: 67,
    author: 'Photo Enthusiast',
    timeAgo: '3 hours ago',
    isLiked: false,
    isSaved: true
  },
  {
    id: '9',
    title: 'Beautiful Dassam Falls',
    location: 'Taimara, Jharkhand',
    image: 'https://tse2.mm.bing.net/th/id/OIP.4-8dgKTWzUgoQuffr0GaTwHaE-?pid=Api&P=0&h=180',
    description: 'Stunning waterfall surrounded by lush greenery and rocky terrain.',
    category: 'waterfalls',
    likes: 334,
    comments: 41,
    author: 'Waterfall Explorer',
    timeAgo: '5 hours ago',
    isLiked: true,
    isSaved: false
  },
  {
    id: '10',
    title: 'Pristine Jonha Falls',
    location: 'Ranchi, Jharkhand',
    image: 'https://tse4.mm.bing.net/th/id/OIP.ZQXPbROQurvRx4qySM5_kQHaE5?pid=Api&P=0&h=180',
    description: 'Hidden gem with crystal clear water and serene surroundings.',
    category: 'waterfalls',
    likes: 289,
    comments: 35,
    author: 'Hidden Gems',
    timeAgo: '7 hours ago',
    isLiked: false,
    isSaved: false
  },
  {
    id: '11',
    title: 'Enchanting Panchghagh Falls',
    location: 'Khunti, Jharkhand',
    image: 'https://tse4.mm.bing.net/th/id/OIP.KU_lto6h9XMOIdGueLn0pwHaEK?pid=Api&P=0&h=180',
    description: 'Five-tiered waterfall creating a mesmerizing natural spectacle.',
    category: 'waterfalls',
    likes: 267,
    comments: 29,
    author: 'Nature Guide',
    timeAgo: '9 hours ago',
    isLiked: false,
    isSaved: true
  },
  {
    id: '12',
    title: 'Serene Hirni Falls',
    location: 'Ranchi, Jharkhand',
    image: 'https://tse3.mm.bing.net/th/id/OIP.FjXk6tCPiuhhFcpzQ5N2IwHaEK?pid=Api&P=0&h=180',
    description: 'Peaceful waterfall perfect for meditation and nature photography.',
    category: 'waterfalls',
    likes: 198,
    comments: 24,
    author: 'Meditation Master',
    timeAgo: '12 hours ago',
    isLiked: false,
    isSaved: false
  },
  // Cuisine
  {
    id: '13',
    title: 'Traditional Jharkhand Thali',
    location: 'Local Restaurant, Ranchi',
    image: 'https://tse4.mm.bing.net/th/id/OIP.pV5Jr5xuxDP3MzGYJBgnUgHaEK?pid=Api&P=0&h=180',
    description: 'Authentic tribal cuisine featuring local ingredients and traditional recipes.',
    category: 'cuisine',
    likes: 387,
    comments: 52,
    author: 'Food Blogger',
    timeAgo: '4 hours ago',
    isLiked: true,
    isSaved: true
  },
  {
    id: '14',
    title: 'Delicious Tribal Delicacies',
    location: 'Village Kitchen, Jharkhand',
    image: 'https://tse1.mm.bing.net/th/id/OIP.58JCelFIS1YI5gN4fYLDLAAAAA?pid=Api&P=0&h=180',
    description: 'Experience the rich flavors of traditional tribal cooking methods.',
    category: 'cuisine',
    likes: 245,
    comments: 33,
    author: 'Culinary Explorer',
    timeAgo: '6 hours ago',
    isLiked: false,
    isSaved: false
  },
  // Adventures/Market
  {
    id: '15',
    title: 'Vibrant Local Market',
    location: 'Main Bazaar, Ranchi',
    image: 'https://tse2.mm.bing.net/th/id/OIP.u6ImwNLUPY_Mi-nodJyHlgHaD7?pid=Api&P=0&h=180',
    description: 'Bustling market with local handicrafts, textiles, and traditional items.',
    category: 'adventures',
    likes: 156,
    comments: 18,
    author: 'Market Explorer',
    timeAgo: '3 hours ago',
    isLiked: false,
    isSaved: false
  },
  {
    id: '16',
    title: 'Adventure Sports Hub',
    location: 'Betla National Park',
    image: 'https://tse3.mm.bing.net/th/id/OIP.CfcnVyiYnt-jZpcaFTIlrAHaFG?pid=Api&P=0&h=180',
    description: 'Thrilling adventure activities including jungle safari and rock climbing.',
    category: 'adventures',
    likes: 423,
    comments: 58,
    author: 'Adventure Guide',
    timeAgo: '5 hours ago',
    isLiked: true,
    isSaved: true
  },
  {
    id: '17',
    title: 'Cultural Festival Experience',
    location: 'Tribal Village, Jharkhand',
    image: 'https://tse4.mm.bing.net/th/id/OIP.x0wkJ0k4goBkPIzkKAq0fQHaEO?pid=Api&P=0&h=180',
    description: 'Immerse yourself in colorful tribal festivals and cultural celebrations.',
    category: 'adventures',
    likes: 298,
    comments: 42,
    author: 'Culture Enthusiast',
    timeAgo: '8 hours ago',
    isLiked: false,
    isSaved: false
  },
  {
    id: '18',
    title: 'Wildlife Safari Adventure',
    location: 'Hazaribagh National Park',
    image: 'https://tse1.mm.bing.net/th/id/OIP.qCtbFdnXt9z1poC6dMZYjQHaEK?pid=Api&P=0&h=180',
    description: 'Exciting wildlife encounters and bird watching opportunities.',
    category: 'adventures',
    likes: 367,
    comments: 49,
    author: 'Wildlife Photographer',
    timeAgo: '10 hours ago',
    isLiked: false,
    isSaved: true
  },
  {
    id: '19',
    title: 'Handicraft Workshop',
    location: 'Artisan Village, Jharkhand',
    image: 'https://tse3.mm.bing.net/th/id/OIP.w_o14t0Wvgtnau_Bo53SDAHaFU?pid=Api&P=0&h=180',
    description: 'Learn traditional crafts from local artisans and create your own souvenirs.',
    category: 'adventures',
    likes: 234,
    comments: 31,
    author: 'Craft Lover',
    timeAgo: '1 day ago',
    isLiked: false,
    isSaved: false
  },
  // Festivals
  {
    id: '20',
    title: 'Vibrant Sarhul Festival Celebration',
    location: 'Tribal Villages, Jharkhand',
    image: 'https://tse3.mm.bing.net/th/id/OIP.-RrQaB8bPDwFZkswtjZmfAHaEK?pid=Api&P=0&h=180',
    description: 'Experience the colorful Sarhul festival, celebrating the arrival of spring with traditional dances, music, and rituals. The tribal communities come together to worship nature and celebrate new beginnings with vibrant decorations and cultural performances.',
    category: 'festivals',
    likes: 456,
    comments: 78,
    author: 'Festival Explorer',
    timeAgo: '3 hours ago',
    isLiked: false,
    isSaved: true
  },
  {
    id: '21',
    title: 'Traditional Karma Festival Dance',
    location: 'Rural Jharkhand',
    image: 'https://tse1.mm.bing.net/th/id/OIP.OfpCT-2mDOrvQMDZydYx7QHaE7?pid=Api&P=0&h=180',
    description: 'Witness the mesmerizing Karma festival where young men and women perform traditional dances around the sacred Karma tree. This harvest festival showcases the rich cultural heritage of Jharkhand with folk songs, traditional attire, and community bonding.',
    category: 'festivals',
    likes: 389,
    comments: 65,
    author: 'Cultural Enthusiast',
    timeAgo: '6 hours ago',
    isLiked: true,
    isSaved: false
  },
  {
    id: '22',
    title: 'Sohrai Festival Art and Celebrations',
    location: 'Hazaribagh, Jharkhand',
    image: 'https://tse2.mm.bing.net/th/id/OIP.qUQwLX32XMaWm_rEfFnZ2gHaEU?pid=Api&P=0&h=180',
    description: 'Discover the beautiful Sohrai festival where tribal women create stunning wall paintings and celebrate the cattle worship festival. The intricate artwork and traditional rituals make this one of the most visually spectacular festivals in Jharkhand.',
    category: 'festivals',
    likes: 523,
    comments: 89,
    author: 'Art & Culture',
    timeAgo: '8 hours ago',
    isLiked: false,
    isSaved: true
  },
  {
    id: '23',
    title: 'Tusu Festival Folk Celebrations',
    location: 'Purulia Border, Jharkhand',
    image: 'https://tse3.mm.bing.net/th/id/OIP.UnO0mryu4JLb7RS5-Bp5AQHaD5?pid=Api&P=0&h=180',
    description: 'Join the joyous Tusu festival celebrations with traditional folk songs, dances, and the famous Tusu dolls. This winter festival brings communities together with music, storytelling, and cultural performances that have been passed down through generations.',
    category: 'festivals',
    likes: 298,
    comments: 47,
    author: 'Folk Tradition',
    timeAgo: '12 hours ago',
    isLiked: true,
    isSaved: false
  },
  {
    id: '24',
    title: 'Baha Festival Spring Celebration',
    location: 'Santhal Villages, Jharkhand',
    image: 'https://tse3.mm.bing.net/th/id/OIP.R90hzA3UO1sRiQpWpidDyQHaFL?pid=Api&P=0&h=180',
    description: 'Experience the vibrant Baha festival marking the beginning of the Santhal new year. Witness traditional flower festivals, community feasts, and cultural programs that celebrate the blooming of Sal flowers and the arrival of spring season.',
    category: 'festivals',
    likes: 367,
    comments: 54,
    author: 'Santhal Culture',
    timeAgo: '1 day ago',
    isLiked: false,
    isSaved: true
  }
];

const categories = [
  { id: 'all', label: 'All', color: 'bg-gray-100 text-gray-700' },
  { id: 'temples', label: 'Temples', color: 'bg-orange-100 text-orange-700' },
  { id: 'mountains', label: 'Mountains', color: 'bg-green-100 text-green-700' },
  { id: 'waterfalls', label: 'Waterfalls', color: 'bg-blue-100 text-blue-700' },
  { id: 'cuisine', label: 'Cuisine', color: 'bg-red-100 text-red-700' },
  { id: 'adventures', label: 'Adventures', color: 'bg-purple-100 text-purple-700' },
  { id: 'festivals', label: 'Festivals', color: 'bg-pink-100 text-pink-700' }
];

const enhancements: Enhancement[] = [
  {
    id: 'ai-description',
    name: 'AI Description Enhancement',
    description: 'Improve your post description with AI-powered suggestions',
    icon: Sparkles,
    color: 'bg-purple-100 text-purple-700',
    mockResult: 'Enhanced with vivid details, emotional language, and travel tips!'
  },
  {
    id: 'location-tags',
    name: 'Smart Location Tags',
    description: 'Add relevant location tags and nearby attractions',
    icon: MapPin,
    color: 'bg-blue-100 text-blue-700',
    mockResult: 'Added: #NearbyAttractions #BestViewingSpots #LocalTips'
  },
  {
    id: 'hashtags',
    name: 'Trending Hashtags',
    description: 'Generate trending hashtags for better visibility',
    icon: Award,
    color: 'bg-green-100 text-green-700',
    mockResult: 'Added: #JharkhandTourism #TravelIndia #NatureLovers #Photography'
  },
  {
    id: 'translation',
    name: 'Multi-language Support',
    description: 'Translate your post to Hindi and local languages',
    icon: Zap,
    color: 'bg-yellow-100 text-yellow-700',
    mockResult: 'Translated to Hindi and Santali for broader reach!'
  },
  {
    id: 'mood-music',
    name: 'Mood & Music Suggestions',
    description: 'Add mood indicators and background music recommendations',
    icon: Volume2,
    color: 'bg-pink-100 text-pink-700',
    mockResult: 'Added: 🎵 Peaceful Nature Sounds | 😌 Relaxing Mood'
  }
];

export default function Feed() {
  const { currentUser, userProfile } = useAuth();
  const [activeFilter, setActiveFilter] = useState('all');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set(['user-1', 'user-2', '3', '6', '9', '13', '16']));
  const [savedPosts, setSavedPosts] = useState<Set<string>>(new Set(['user-2', '2', '5', '8', '11', '13', '16', '18']));
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showEnhancements, setShowEnhancements] = useState(false);
  const [selectedEnhancements, setSelectedEnhancements] = useState<Set<string>>(new Set());
  const [firestorePosts, setFirestorePosts] = useState<FirestorePost[]>([]);
  const [loading, setLoading] = useState(false);
  const [newPost, setNewPost] = useState<NewPost>({
    title: '',
    location: '',
    description: '',
    category: 'temples',
    image: ''
  });

  // Load posts from Firestore on component mount
  React.useEffect(() => {
    const loadPosts = async () => {
      try {
        const fetchedPosts = await getAllPosts();
        setFirestorePosts(fetchedPosts);
      } catch (error) {
        console.error('Error loading posts:', error);
      }
    };

    loadPosts();
  }, []);

  // Combine mock posts with Firestore posts
  const allPosts = [
    ...firestorePosts.map(post => ({ ...post, isUserPost: post.authorId === currentUser?.uid })),
    ...posts
  ];

  const filteredPosts = activeFilter === 'all' 
    ? allPosts 
    : allPosts.filter(post => post.category === activeFilter);

  const handleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(postId)) {
        newLiked.delete(postId);
      } else {
        newLiked.add(postId);
      }
      return newLiked;
    });
  };

  const handleSave = (postId: string) => {
    setSavedPosts(prev => {
      const newSaved = new Set(prev);
      if (newSaved.has(postId)) {
        newSaved.delete(postId);
      } else {
        newSaved.add(postId);
      }
      return newSaved;
    });
  };

  const handleCreatePost = async () => {
    if (!newPost.title || !newPost.location || !newPost.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (!currentUser || !userProfile) {
      alert('You must be logged in to create a post');
      return;
    }

    setLoading(true);
    try {
      const postData = {
        ...newPost,
        isEnhanced: selectedEnhancements.size > 0,
        enhancementType: selectedEnhancements.size > 0 ? Array.from(selectedEnhancements)[0] : undefined
      };

      await createPost(postData, currentUser.uid, userProfile.email.split('@')[0]);
      
      // Reload posts to show the new one
      const updatedPosts = await getAllPosts();
      setFirestorePosts(updatedPosts);

      // Reset form
      setNewPost({
        title: '',
        location: '',
        description: '',
        category: 'temples',
        image: ''
      });
      setSelectedEnhancements(new Set());
      setShowCreatePost(false);
      setShowEnhancements(false);

      alert('Post created successfully! 🎉');
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Failed to create post. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  const toggleEnhancement = (enhancementId: string) => {
    setSelectedEnhancements(prev => {
      const newSelected = new Set(prev);
      if (newSelected.has(enhancementId)) {
        newSelected.delete(enhancementId);
      } else {
        newSelected.add(enhancementId);
      }
      return newSelected;
    });
  };

  const applyEnhancements = () => {
    if (selectedEnhancements.size === 0) {
      alert('Please select at least one enhancement');
      return;
    }

    // Mock enhancement application
    let enhancedDescription = newPost.description;
    
    selectedEnhancements.forEach(enhancementId => {
      const enhancement = enhancements.find(e => e.id === enhancementId);
      if (enhancement) {
        enhancedDescription += `\n\n✨ ${enhancement.mockResult}`;
      }
    });

    setNewPost(prev => ({
      ...prev,
      description: enhancedDescription
    }));

    setShowEnhancements(false);
    alert('Enhancements applied successfully! 🚀');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-900">Discover Jharkhand</h1>
          <button
            onClick={() => setShowCreatePost(true)}
            className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-200 shadow-lg flex items-center"
          >
            <Plus className="h-5 w-5 mr-2" />
            Create Post
          </button>
        </div>
        <p className="text-gray-600 mb-6">Explore the beauty and culture of Jharkhand through our community posts</p>
        
        {/* Filter Buttons */}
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
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Create New Post</h2>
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
                  value={newPost.title}
                  onChange={(e) => setNewPost(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Give your post an engaging title..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
                <input
                  type="text"
                  value={newPost.location}
                  onChange={(e) => setNewPost(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="Where was this taken? (e.g., Hundru Falls, Ranchi)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                <select
                  value={newPost.category}
                  onChange={(e) => setNewPost(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {categories.filter(cat => cat.id !== 'all').map(category => (
                    <option key={category.id} value={category.id}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image URL (Optional)</label>
                <input
                  type="url"
                  value={newPost.image}
                  onChange={(e) => setNewPost(prev => ({ ...prev, image: e.target.value }))}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">Description *</label>
                  <button
                    onClick={() => setShowEnhancements(true)}
                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm font-medium flex items-center"
                  >
                    <Sparkles className="h-4 w-4 mr-1" />
                    Enhance
                  </button>
                </div>
                <textarea
                  value={newPost.description}
                  onChange={(e) => setNewPost(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Share your experience, tips, and what made this place special..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                />
              </div>

              {selectedEnhancements.size > 0 && (
                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-medium text-purple-900 mb-2">Selected Enhancements:</h4>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(selectedEnhancements).map(enhancementId => {
                      const enhancement = enhancements.find(e => e.id === enhancementId);
                      if (!enhancement) return null;
                      const Icon = enhancement.icon;
                      return (
                        <span key={enhancementId} className={`px-3 py-1 rounded-full text-sm font-medium ${enhancement.color} flex items-center`}>
                          <Icon className="h-3 w-3 mr-1" />
                          {enhancement.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowCreatePost(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreatePost}
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Creating...' : 'Create Post'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Enhancement Modal */}
      {showEnhancements && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Sparkles className="h-6 w-6 mr-2 text-purple-600" />
                  Post Enhancements
                </h2>
                <button
                  onClick={() => setShowEnhancements(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <p className="text-gray-600 mt-2">Select enhancements to make your post more engaging and discoverable</p>
            </div>
            
            <div className="p-6 space-y-4">
              {enhancements.map(enhancement => {
                const Icon = enhancement.icon;
                const isSelected = selectedEnhancements.has(enhancement.id);
                return (
                  <div
                    key={enhancement.id}
                    onClick={() => toggleEnhancement(enhancement.id)}
                    className={`
                      p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
                      ${isSelected 
                        ? 'border-purple-500 bg-purple-50' 
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }
                    `}
                  >
                    <div className="flex items-start">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 ${enhancement.color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{enhancement.name}</h3>
                        <p className="text-gray-600 text-sm mb-2">{enhancement.description}</p>
                        <p className="text-xs text-purple-600 font-medium">Preview: {enhancement.mockResult}</p>
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                          <ThumbsUp className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowEnhancements(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={applyEnhancements}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-medium flex items-center justify-center"
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  Apply Enhancements
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Posts Grid */}
      <div className="space-y-6">
        {filteredPosts.map(post => (
          <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            {/* Post Header */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${post.isUserPost ? 'bg-green-600' : 'bg-green-100'} rounded-full flex items-center justify-center`}>
                    <span className={`${post.isUserPost ? 'text-white' : 'text-green-600'} font-semibold text-sm`}>
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center">
                      <p className="font-semibold text-gray-900">{post.author}</p>
                      {post.isUserPost && (
                        <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          Your Post
                        </span>
                      )}
                      {post.isEnhanced && (
                        <span className="ml-2 px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium flex items-center">
                          <Sparkles className="h-3 w-3 mr-1" />
                          Enhanced
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{post.timeAgo}</p>
                  </div>
                </div>
                <span className={`
                  px-3 py-1 rounded-full text-xs font-medium
                  ${categories.find(c => c.id === post.category)?.color || 'bg-gray-100 text-gray-700'}
                `}>
                  {categories.find(c => c.id === post.category)?.label}
                </span>
              </div>
            </div>

            {/* Post Image */}
            <div className="relative">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-64 object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-lg">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{post.location}</span>
                </div>
              </div>
            </div>

            {/* Post Content */}
            <div className="p-4">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h3>
              <p className="text-gray-600 mb-4">{post.description}</p>

              {/* Post Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-6">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`
                      flex items-center space-x-2 transition-colors duration-200
                      ${likedPosts.has(post.id) 
                        ? 'text-red-500' 
                        : 'text-gray-500 hover:text-red-500'
                      }
                    `}
                  >
                    <Heart className={`h-5 w-5 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                    <span className="text-sm font-medium">
                      {post.likes + (likedPosts.has(post.id) && !post.isLiked ? 1 : likedPosts.has(post.id) ? 0 : post.isLiked ? -1 : 0)}
                    </span>
                  </button>
                  
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors duration-200">
                    <MessageCircle className="h-5 w-5" />
                    <span className="text-sm font-medium">{post.comments}</span>
                  </button>

                  <button
                    onClick={() => handleSave(post.id)}
                    className={`
                      flex items-center space-x-2 transition-colors duration-200
                      ${savedPosts.has(post.id) 
                        ? 'text-yellow-500' 
                        : 'text-gray-500 hover:text-yellow-500'
                      }
                    `}
                  >
                    {savedPosts.has(post.id) ? (
                      <BookmarkCheck className="h-5 w-5 fill-current" />
                    ) : (
                      <Bookmark className="h-5 w-5" />
                    )}
                    <span className="text-sm font-medium">Save</span>
                  </button>
                </div>
                
                <button className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors duration-200">
                  <Share2 className="h-5 w-5" />
                  <span className="text-sm font-medium">Share</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No posts found for this category.</p>
        </div>
      )}
    </div>
  );
}