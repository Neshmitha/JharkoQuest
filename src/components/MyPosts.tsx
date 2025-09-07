import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getUserPosts, deletePost, Post as FirestorePost } from '../services/postService';
import { Heart, MessageCircle, Share2, MapPin, Eye, Edit, Trash2, Bookmark, BookmarkCheck, Sparkles, Calendar, TrendingUp, Users } from 'lucide-react';

interface Post {
  id: string;
  title: string;
  location: string;
  image: string;
  description: string;
  category: string;
  likes: number;
  comments: number;
  views: number;
  author: string;
  timeAgo: string;
  isLiked?: boolean;
  isSaved?: boolean;
  isEnhanced?: boolean;
  enhancementType?: string;
}

// Mock user posts data
const userPosts: Post[] = [
  {
    id: 'user-1',
    title: 'My Amazing Trip to Hundru Falls',
    location: 'Hundru Falls, Ranchi',
    image: 'https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg',
    description: 'Just visited the breathtaking Hundru Falls! The 98-meter cascade was absolutely spectacular. Perfect weather for photography and the trek down was adventurous. Highly recommend visiting during winter months for the best experience! 📸✨',
    category: 'waterfalls',
    likes: 45,
    comments: 12,
    views: 234,
    author: 'You',
    timeAgo: '2 hours ago',
    isLiked: true,
    isSaved: false,
    isEnhanced: true,
    enhancementType: 'AI Description Enhancement'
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
    views: 456,
    author: 'You',
    timeAgo: '1 day ago',
    isLiked: true,
    isSaved: true,
    isEnhanced: true,
    enhancementType: 'Trending Hashtags'
  },
  {
    id: 'user-3',
    title: 'Adventure at Betla National Park',
    location: 'Betla National Park, Latehar',
    image: 'https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg',
    description: 'Wildlife safari was incredible! Spotted a tiger family and several elephants. The forest is so peaceful and the guide was very knowledgeable about the local ecosystem. Perfect place for nature lovers!',
    category: 'adventures',
    likes: 89,
    comments: 34,
    views: 567,
    author: 'You',
    timeAgo: '3 days ago',
    isLiked: true,
    isSaved: false,
    isEnhanced: false
  },
  {
    id: 'user-4',
    title: 'Traditional Jharkhand Cuisine Experience',
    location: 'Tribal Village, Ranchi',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    description: 'Tried authentic tribal cuisine today! Dhuska with aloo curry was amazing. The local family was so welcoming and taught me about their cooking traditions. Food tastes so much better when made with love! 🍽️',
    category: 'cuisine',
    likes: 52,
    comments: 18,
    views: 298,
    author: 'You',
    timeAgo: '5 days ago',
    isLiked: false,
    isSaved: true,
    isEnhanced: true,
    enhancementType: 'Multi-language Support'
  },
  {
    id: 'user-5',
    title: 'Sunrise at Netarhat Hill Station',
    location: 'Netarhat, Latehar',
    image: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg',
    description: 'Woke up at 5 AM to catch this magical sunrise at the Queen of Chotanagpur. The view was absolutely worth the early morning trek. The golden light over the hills was mesmerizing!',
    category: 'mountains',
    likes: 78,
    comments: 29,
    views: 445,
    author: 'You',
    timeAgo: '1 week ago',
    isLiked: true,
    isSaved: true,
    isEnhanced: false
  }
];

// Mock liked posts (posts from other users that current user liked)
const likedPosts: Post[] = [
  {
    id: 'liked-1',
    title: 'Ancient Jagannath Temple',
    location: 'Ranchi, Jharkhand',
    image: 'https://tse3.mm.bing.net/th/id/OIP.x9UKyNL1E0_lkAwIBGzMxAHaFi?pid=Api&P=0&h=180',
    description: 'A magnificent temple showcasing traditional architecture and spiritual serenity.',
    category: 'temples',
    likes: 245,
    comments: 32,
    views: 1234,
    author: 'Priya Sharma',
    timeAgo: '2 hours ago',
    isLiked: true,
    isSaved: false
  },
  {
    id: 'liked-2',
    title: 'Scenic Mountain Range',
    location: 'Netarhat, Jharkhand',
    image: 'https://tse1.mm.bing.net/th/id/OIP.JGJsrct8rxo6P-xdoNaZVAHaE6?pid=Api&P=0&h=180',
    description: 'Queen of Chotanagpur with stunning sunrise and sunset views.',
    category: 'mountains',
    likes: 278,
    comments: 38,
    views: 987,
    author: 'Nature Lover',
    timeAgo: '1 day ago',
    isLiked: true,
    isSaved: false
  },
  {
    id: 'liked-3',
    title: 'Traditional Jharkhand Thali',
    location: 'Local Restaurant, Ranchi',
    image: 'https://tse4.mm.bing.net/th/id/OIP.pV5Jr5xuxDP3MzGYJBgnUgHaEK?pid=Api&P=0&h=180',
    description: 'Authentic tribal cuisine featuring local ingredients and traditional recipes.',
    category: 'cuisine',
    likes: 387,
    comments: 52,
    views: 1567,
    author: 'Food Blogger',
    timeAgo: '4 hours ago',
    isLiked: true,
    isSaved: true
  }
];

// Mock saved posts
const savedPosts: Post[] = [
  {
    id: 'saved-1',
    title: 'Sacred Baidyanath Temple',
    location: 'Deoghar, Jharkhand',
    image: 'https://tse2.mm.bing.net/th/id/OIP.jEgirFuy-6Fms7p_LV2b9wHaFj?pid=Api&P=0&h=180',
    description: 'One of the twelve Jyotirlingas, a must-visit pilgrimage destination.',
    category: 'temples',
    likes: 189,
    comments: 28,
    views: 876,
    author: 'Rajesh Kumar',
    timeAgo: '4 hours ago',
    isLiked: false,
    isSaved: true
  },
  {
    id: 'saved-2',
    title: 'Parasnath Hills Trek',
    location: 'Giridih, Jharkhand',
    image: 'https://tse2.mm.bing.net/th/id/OIP.X4Xs0L0lt-wwnw8Tvwb81wHaEK?pid=Api&P=0&h=180',
    description: 'Highest peak in Jharkhand offering breathtaking views and spiritual significance.',
    category: 'mountains',
    likes: 312,
    comments: 45,
    views: 1345,
    author: 'Adventure Seeker',
    timeAgo: '1 day ago',
    isLiked: false,
    isSaved: true
  },
  {
    id: 'saved-3',
    title: 'Adventure Sports Hub',
    location: 'Betla National Park',
    image: 'https://tse3.mm.bing.net/th/id/OIP.CfcnVyiYnt-jZpcaFTIlrAHaFG?pid=Api&P=0&h=180',
    description: 'Thrilling adventure activities including jungle safari and rock climbing.',
    category: 'adventures',
    likes: 423,
    comments: 58,
    views: 1876,
    author: 'Adventure Guide',
    timeAgo: '5 hours ago',
    isLiked: true,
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

export default function MyPosts() {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'my-posts' | 'liked' | 'saved'>('my-posts');
  const [activeFilter, setActiveFilter] = useState('all');
  const [firestorePosts, setFirestorePosts] = useState<FirestorePost[]>([]);
  const [loading, setLoading] = useState(false);

  // Load user's posts from Firestore
  React.useEffect(() => {
    const loadUserPosts = async () => {
      if (!currentUser) return;
      
      try {
        setLoading(true);
        const fetchedPosts = await getUserPosts(currentUser.uid);
        setFirestorePosts(fetchedPosts);
      } catch (error) {
        console.error('Error loading user posts:', error);
      } finally {
        setLoading(false);
      }
    };

    if (activeTab === 'my-posts') {
      loadUserPosts();
    }
  }, [currentUser, activeTab]);

  const getCurrentPosts = () => {
    let posts: Post[] = [];
    switch (activeTab) {
      case 'my-posts':
        posts = [...firestorePosts, ...userPosts];
        break;
      case 'liked':
        posts = likedPosts;
        break;
      case 'saved':
        posts = savedPosts;
        break;
    }

    return activeFilter === 'all' 
      ? posts 
      : posts.filter(post => post.category === activeFilter);
  };

  const getTabStats = () => {
    const allUserPosts = [...firestorePosts, ...userPosts];
    const totalLikes = allUserPosts.reduce((sum, post) => sum + post.likes, 0);
    const totalViews = allUserPosts.reduce((sum, post) => sum + post.views, 0);
    const totalComments = allUserPosts.reduce((sum, post) => sum + post.comments, 0);

    return {
      posts: allUserPosts.length,
      likes: totalLikes,
      views: totalViews,
      comments: totalComments,
      saved: savedPosts.length,
      likedPosts: likedPosts.length
    };
  };

  const stats = getTabStats();
  const currentPosts = getCurrentPosts();

  const handleEdit = (postId: string) => {
    alert(`Edit post ${postId} - Feature coming soon!`);
  };

  const handleDelete = async (postId: string) => {
    if (!confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      await deletePost(postId);
      // Reload posts after deletion
      if (currentUser) {
        const updatedPosts = await getUserPosts(currentUser.uid);
        setFirestorePosts(updatedPosts);
      }
      alert('Post deleted successfully!');
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post. Please try again.');
    }
  };

  const handleToggleLike = (postId: string) => {
    alert(`Toggled like for post ${postId}`);
  };

  const handleToggleSave = (postId: string) => {
    alert(`Toggled save for post ${postId}`);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {loading && (
        <div className="text-center py-4">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
          <p className="text-gray-600 mt-2">Loading your posts...</p>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">My Posts</h1>
        <p className="text-gray-600 mb-6">Manage your posts, view liked content, and track your saved items</p>
        
        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.posts}</div>
            <div className="text-sm text-gray-600">My Posts</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{stats.likes}</div>
            <div className="text-sm text-gray-600">Total Likes</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{stats.views}</div>
            <div className="text-sm text-gray-600">Total Views</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{stats.comments}</div>
            <div className="text-sm text-gray-600">Comments</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">{stats.saved}</div>
            <div className="text-sm text-gray-600">Saved</div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-4 text-center">
            <div className="text-2xl font-bold text-pink-600">{stats.likedPosts}</div>
            <div className="text-sm text-gray-600">Liked Posts</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: 'my-posts', label: 'My Posts', icon: Edit, count: stats.posts },
            { id: 'liked', label: 'Liked Posts', icon: Heart, count: stats.likedPosts },
            { id: 'saved', label: 'Saved Posts', icon: Bookmark, count: stats.saved }
          ].map(({ id, label, icon: Icon, count }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`
                flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-200
                ${activeTab === id 
                  ? 'bg-green-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              <Icon className="h-4 w-4 mr-2" />
              {label}
              <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                activeTab === id ? 'bg-white/20' : 'bg-gray-200'
              }`}>
                {count}
              </span>
            </button>
          ))}
        </div>
        
        {/* Filter Buttons */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <span className="text-sm text-gray-500 flex-shrink-0">Filter:</span>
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

      {/* Posts Grid */}
      <div className="space-y-6">
        {currentPosts.map(post => (
          <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            {/* Post Header */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${activeTab === 'my-posts' ? 'bg-green-600' : 'bg-green-100'} rounded-full flex items-center justify-center`}>
                    <span className={`${activeTab === 'my-posts' ? 'text-white' : 'text-green-600'} font-semibold text-sm`}>
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center">
                      <p className="font-semibold text-gray-900">{post.author}</p>
                      {activeTab === 'my-posts' && (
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
                    {post.enhancementType && (
                      <p className="text-xs text-purple-600">{post.enhancementType}</p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`
                    px-3 py-1 rounded-full text-xs font-medium
                    ${categories.find(c => c.id === post.category)?.color || 'bg-gray-100 text-gray-700'}
                  `}>
                    {categories.find(c => c.id === post.category)?.label}
                  </span>
                  {activeTab === 'my-posts' && (
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => handleEdit(post.id)}
                        className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit post"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete post"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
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

              {/* Post Stats */}
              {activeTab === 'my-posts' && (
                <div className="flex items-center space-x-6 mb-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    <span>{post.views} views</span>
                  </div>
                  <div className="flex items-center">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span>Engagement: {Math.round(((post.likes + post.comments) / post.views) * 100)}%</span>
                  </div>
                </div>
              )}

              {/* Post Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-6">
                  <button
                    onClick={() => handleToggleLike(post.id)}
                    className={`
                      flex items-center space-x-2 transition-colors duration-200
                      ${post.isLiked 
                        ? 'text-red-500' 
                        : 'text-gray-500 hover:text-red-500'
                      }
                    `}
                  >
                    <Heart className={`h-5 w-5 ${post.isLiked ? 'fill-current' : ''}`} />
                    <span className="text-sm font-medium">{post.likes}</span>
                  </button>
                  
                  <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors duration-200">
                    <MessageCircle className="h-5 w-5" />
                    <span className="text-sm font-medium">{post.comments}</span>
                  </button>

                  <button
                    onClick={() => handleToggleSave(post.id)}
                    className={`
                      flex items-center space-x-2 transition-colors duration-200
                      ${post.isSaved 
                        ? 'text-yellow-500' 
                        : 'text-gray-500 hover:text-yellow-500'
                      }
                    `}
                  >
                    {post.isSaved ? (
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

      {currentPosts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">
            {activeTab === 'my-posts' ? '📝' : activeTab === 'liked' ? '❤️' : '🔖'}
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {activeTab === 'my-posts' ? 'No posts yet' : 
             activeTab === 'liked' ? 'No liked posts' : 'No saved posts'}
          </h3>
          <p className="text-gray-500 mb-6">
            {activeTab === 'my-posts' ? 'Start sharing your Jharkhand experiences!' : 
             activeTab === 'liked' ? 'Like posts to see them here' : 'Save posts to read them later'}
          </p>
          {activeTab === 'my-posts' && (
            <button className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-200 shadow-lg">
              Create Your First Post
            </button>
          )}
        </div>
      )}
    </div>
  );
}