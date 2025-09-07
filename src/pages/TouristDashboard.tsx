import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Feed from '../components/Feed';
import ChatBot from '../components/ChatBot';
import InteractiveMaps from '../components/InteractiveMaps';
import ItineraryPlanning from '../components/ItineraryPlanning';
import HospitalityEmergency from '../components/HospitalityEmergency';
import MyPosts from '../components/MyPosts';
import AlertsUpdates from '../components/AlertsUpdates';
import LocalMarketplace from '../components/LocalMarketplace';

export default function TouristDashboard() {
  const { currentUser, userProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = React.useState('feed');
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [chatBotOpen, setChatBotOpen] = React.useState(false);

  async function handleLogout() {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'feed':
        return <Feed />;
      case 'my-posts':
        return <MyPosts />;
      case 'itinerary':
        return (
          <ItineraryPlanning />
        );
      case 'maps':
        return (
          <InteractiveMaps />
        );
      case 'hospitality':
        return (
          <HospitalityEmergency />
        );
      case 'marketplace':
        return (
          <LocalMarketplace />
        );
      case 'alerts':
        return (
          <AlertsUpdates />
        );
      case 'profile':
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Profile</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600 mb-2"><strong>Email:</strong> {currentUser?.email}</p>
              <p className="text-gray-600 mb-2"><strong>Role:</strong> {userProfile?.role}</p>
              <p className="text-gray-600"><strong>Member since:</strong> {userProfile?.createdAt?.toLocaleDateString()}</p>
            </div>
          </div>
        );
      default:
        return <Feed />;
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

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
            <h1 className="text-lg font-semibold text-gray-900">
              {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
            </h1>
            <div className="w-6"></div>
          </div>
        </div>

        {/* Content Area */}
        <div className="min-h-screen bg-gray-50">
          {renderContent()}
        </div>
      </div>

      {/* Floating ChatBot */}
      <ChatBot 
        isOpen={chatBotOpen} 
        onToggle={() => setChatBotOpen(!chatBotOpen)} 
      />
    </div>
  );
}