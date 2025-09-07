import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, 
  Users, 
  TrendingUp, 
  BarChart3, 
  MapPin, 
  Calendar,
  Menu,
  X,
  Eye,
  Heart,
  MessageSquare,
  Star,
  DollarSign,
  Activity,
  Globe,
  Zap,
  Target,
  Award,
  Clock,
  Filter,
  Download,
  RefreshCw,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';

interface AnalyticsData {
  totalUsers: number;
  totalProviders: number;
  totalPosts: number;
  totalBookings: number;
  monthlyGrowth: {
    users: number;
    providers: number;
    posts: number;
    bookings: number;
  };
  popularDestinations: Array<{
    name: string;
    visits: number;
    growth: number;
  }>;
  userEngagement: {
    dailyActiveUsers: number;
    averageSessionTime: number;
    postsPerUser: number;
    likesPerPost: number;
  };
  revenueData: {
    totalRevenue: number;
    monthlyRevenue: number;
    averageBookingValue: number;
    topEarningProviders: Array<{
      name: string;
      revenue: number;
      bookings: number;
    }>;
  };
  geographicData: Array<{
    district: string;
    tourists: number;
    providers: number;
    revenue: number;
  }>;
  seasonalTrends: Array<{
    month: string;
    tourists: number;
    bookings: number;
    revenue: number;
  }>;
}

// Mock analytics data
const mockAnalyticsData: AnalyticsData = {
  totalUsers: 15420,
  totalProviders: 342,
  totalPosts: 2847,
  totalBookings: 1256,
  monthlyGrowth: {
    users: 12.5,
    providers: 8.3,
    posts: 15.7,
    bookings: 22.1
  },
  popularDestinations: [
    { name: 'Hundru Falls', visits: 2340, growth: 15.2 },
    { name: 'Baidyanath Temple', visits: 1890, growth: 8.7 },
    { name: 'Betla National Park', visits: 1567, growth: 23.4 },
    { name: 'Netarhat', visits: 1234, growth: 11.8 },
    { name: 'Parasnath Hills', visits: 987, growth: 6.9 }
  ],
  userEngagement: {
    dailyActiveUsers: 3420,
    averageSessionTime: 24.5,
    postsPerUser: 2.8,
    likesPerPost: 15.6
  },
  revenueData: {
    totalRevenue: 2450000,
    monthlyRevenue: 340000,
    averageBookingValue: 1950,
    topEarningProviders: [
      { name: 'Jharkhand Heritage Tours', revenue: 145000, bookings: 89 },
      { name: 'Adventure Sports Jharkhand', revenue: 98000, bookings: 67 },
      { name: 'Cultural Heritage Society', revenue: 76000, bookings: 45 },
      { name: 'Tribal Handicrafts Emporium', revenue: 54000, bookings: 123 },
      { name: 'Ranchi Food Paradise', revenue: 43000, bookings: 234 }
    ]
  },
  geographicData: [
    { district: 'Ranchi', tourists: 4567, providers: 89, revenue: 567000 },
    { district: 'Deoghar', tourists: 3421, providers: 67, revenue: 423000 },
    { district: 'Jamshedpur', tourists: 2890, providers: 54, revenue: 345000 },
    { district: 'Hazaribagh', tourists: 2134, providers: 43, revenue: 289000 },
    { district: 'Giridih', tourists: 1876, providers: 32, revenue: 234000 },
    { district: 'Latehar', tourists: 1543, providers: 28, revenue: 198000 }
  ],
  seasonalTrends: [
    { month: 'Jan', tourists: 1200, bookings: 89, revenue: 145000 },
    { month: 'Feb', tourists: 1350, bookings: 102, revenue: 167000 },
    { month: 'Mar', tourists: 1890, bookings: 145, revenue: 234000 },
    { month: 'Apr', tourists: 1567, bookings: 123, revenue: 198000 },
    { month: 'May', tourists: 1234, bookings: 98, revenue: 156000 },
    { month: 'Jun', tourists: 987, bookings: 76, revenue: 123000 },
    { month: 'Jul', tourists: 1123, bookings: 87, revenue: 134000 },
    { month: 'Aug', tourists: 1456, bookings: 112, revenue: 178000 },
    { month: 'Sep', tourists: 1678, bookings: 134, revenue: 201000 },
    { month: 'Oct', tourists: 2134, bookings: 167, revenue: 267000 },
    { month: 'Nov', tourists: 2456, bookings: 189, revenue: 298000 },
    { month: 'Dec', tourists: 2890, bookings: 234, revenue: 345000 }
  ]
};

export default function OfficialDashboard() {
  const { currentUser, userProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>(mockAnalyticsData);
  const [loading, setLoading] = useState(false);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  async function handleLogout() {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  }

  const menuItems = [
    { id: 'overview', label: 'Analytics Overview', icon: BarChart3 },
    { id: 'destinations', label: 'Popular Destinations', icon: MapPin },
    { id: 'users', label: 'User Analytics', icon: Users },
    { id: 'revenue', label: 'Revenue Analytics', icon: DollarSign },
    { id: 'geographic', label: 'Geographic Insights', icon: Globe },
    { id: 'trends', label: 'Seasonal Trends', icon: TrendingUp }
  ];

  const refreshData = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <ArrowUp className="h-4 w-4 text-green-500" />;
    if (growth < 0) return <ArrowDown className="h-4 w-4 text-red-500" />;
    return <Minus className="h-4 w-4 text-gray-500" />;
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-600';
    if (growth < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
            Tourism Analytics Dashboard
          </h2>
          <p className="text-lg text-gray-600">
            Monitor Jharkhand tourism trends, user engagement, and platform performance
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button
            onClick={refreshData}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Users</p>
              <p className="text-3xl font-bold text-gray-900">{analyticsData.totalUsers.toLocaleString()}</p>
              <div className="flex items-center mt-2">
                {getGrowthIcon(analyticsData.monthlyGrowth.users)}
                <span className={`text-sm font-medium ml-1 ${getGrowthColor(analyticsData.monthlyGrowth.users)}`}>
                  {analyticsData.monthlyGrowth.users}% from last month
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Service Providers</p>
              <p className="text-3xl font-bold text-gray-900">{analyticsData.totalProviders.toLocaleString()}</p>
              <div className="flex items-center mt-2">
                {getGrowthIcon(analyticsData.monthlyGrowth.providers)}
                <span className={`text-sm font-medium ml-1 ${getGrowthColor(analyticsData.monthlyGrowth.providers)}`}>
                  {analyticsData.monthlyGrowth.providers}% from last month
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Award className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Bookings</p>
              <p className="text-3xl font-bold text-gray-900">{analyticsData.totalBookings.toLocaleString()}</p>
              <div className="flex items-center mt-2">
                {getGrowthIcon(analyticsData.monthlyGrowth.bookings)}
                <span className={`text-sm font-medium ml-1 ${getGrowthColor(analyticsData.monthlyGrowth.bookings)}`}>
                  {analyticsData.monthlyGrowth.bookings}% from last month
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Platform Revenue</p>
              <p className="text-3xl font-bold text-gray-900">₹{(analyticsData.revenueData.totalRevenue / 100000).toFixed(1)}L</p>
              <div className="flex items-center mt-2">
                <ArrowUp className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium ml-1 text-green-600">
                  18.2% from last month
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Popular Destinations */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Destinations</h3>
          <div className="space-y-4">
            {analyticsData.popularDestinations.slice(0, 5).map((destination, index) => (
              <div key={destination.name} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-sm font-semibold text-blue-600">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{destination.name}</p>
                    <p className="text-sm text-gray-500">{destination.visits.toLocaleString()} visits</p>
                  </div>
                </div>
                <div className="flex items-center">
                  {getGrowthIcon(destination.growth)}
                  <span className={`text-sm font-medium ml-1 ${getGrowthColor(destination.growth)}`}>
                    {destination.growth}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* User Engagement */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">User Engagement</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <Activity className="h-5 w-5 text-blue-600" />
                <span className="text-2xl font-bold text-blue-600">
                  {analyticsData.userEngagement.dailyActiveUsers.toLocaleString()}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Daily Active Users</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <Clock className="h-5 w-5 text-green-600" />
                <span className="text-2xl font-bold text-green-600">
                  {analyticsData.userEngagement.averageSessionTime}m
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Avg Session Time</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <MessageSquare className="h-5 w-5 text-purple-600" />
                <span className="text-2xl font-bold text-purple-600">
                  {analyticsData.userEngagement.postsPerUser}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Posts per User</p>
            </div>
            <div className="bg-red-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <Heart className="h-5 w-5 text-red-600" />
                <span className="text-2xl font-bold text-red-600">
                  {analyticsData.userEngagement.likesPerPost}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-1">Likes per Post</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDestinations = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Destinations Analytics</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {analyticsData.popularDestinations.map((destination, index) => (
          <div key={destination.name} className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{destination.name}</h3>
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold text-blue-600">#{index + 1}</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Total Visits</span>
                <span className="font-semibold text-gray-900">{destination.visits.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Growth Rate</span>
                <div className="flex items-center">
                  {getGrowthIcon(destination.growth)}
                  <span className={`font-semibold ml-1 ${getGrowthColor(destination.growth)}`}>
                    {destination.growth}%
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ width: `${(destination.visits / analyticsData.popularDestinations[0].visits) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">User Analytics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.totalUsers.toLocaleString()}</p>
            </div>
            <Users className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Daily Active</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.userEngagement.dailyActiveUsers.toLocaleString()}</p>
            </div>
            <Activity className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Avg Session</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.userEngagement.averageSessionTime}m</p>
            </div>
            <Clock className="h-8 w-8 text-purple-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Posts/User</p>
              <p className="text-2xl font-bold text-gray-900">{analyticsData.userEngagement.postsPerUser}</p>
            </div>
            <MessageSquare className="h-8 w-8 text-orange-600" />
          </div>
        </div>
      </div>
    </div>
  );

  const renderRevenue = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Revenue Analytics</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">₹{(analyticsData.revenueData.totalRevenue / 100000).toFixed(1)}L</p>
            </div>
            <DollarSign className="h-8 w-8 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Monthly Revenue</p>
              <p className="text-2xl font-bold text-gray-900">₹{(analyticsData.revenueData.monthlyRevenue / 1000).toFixed(0)}K</p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Avg Booking Value</p>
              <p className="text-2xl font-bold text-gray-900">₹{analyticsData.revenueData.averageBookingValue.toLocaleString()}</p>
            </div>
            <Target className="h-8 w-8 text-purple-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Earning Providers</h3>
        <div className="space-y-4">
          {analyticsData.revenueData.topEarningProviders.map((provider, index) => (
            <div key={provider.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-sm font-semibold text-green-600">{index + 1}</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{provider.name}</p>
                  <p className="text-sm text-gray-500">{provider.bookings} bookings</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">₹{(provider.revenue / 1000).toFixed(0)}K</p>
                <p className="text-sm text-gray-500">Revenue</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderGeographic = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Geographic Insights</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {analyticsData.geographicData.map((district) => (
          <div key={district.district} className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{district.district}</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Tourists</span>
                <span className="font-semibold text-blue-600">{district.tourists.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Providers</span>
                <span className="font-semibold text-green-600">{district.providers}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Revenue</span>
                <span className="font-semibold text-purple-600">₹{(district.revenue / 1000).toFixed(0)}K</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTrends = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Seasonal Trends</h2>
      
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Month</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Tourists</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Bookings</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {analyticsData.seasonalTrends.map((trend) => (
                <tr key={trend.month} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{trend.month}</td>
                  <td className="py-3 px-4 text-blue-600">{trend.tourists.toLocaleString()}</td>
                  <td className="py-3 px-4 text-green-600">{trend.bookings}</td>
                  <td className="py-3 px-4 text-purple-600">₹{(trend.revenue / 1000).toFixed(0)}K</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return renderOverview();
      case 'destinations':
        return renderDestinations();
      case 'users':
        return renderUsers();
      case 'revenue':
        return renderRevenue();
      case 'geographic':
        return renderGeographic();
      case 'trends':
        return renderTrends();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex">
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
          <h2 className="text-xl font-bold text-blue-700">Tourism Analytics</h2>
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
                    ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-700' 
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
    </div>
  );
}