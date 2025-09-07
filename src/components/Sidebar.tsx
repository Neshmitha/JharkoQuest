import React from 'react';
import { 
  Home, 
  Calendar, 
  Map, 
  ShoppingBag, 
  Bell, 
  User, 
  LogOut,
  X,
  Heart
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  onLogout: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ activeSection, onSectionChange, onLogout, isOpen, onClose }: SidebarProps) {
  const menuItems = [
    { id: 'feed', label: 'Feed', icon: Home },
    { id: 'my-posts', label: 'My Posts', icon: User },
    { id: 'itinerary', label: 'Itinerary Planning', icon: Calendar },
    { id: 'maps', label: 'Interactive Maps', icon: Map },
    { id: 'marketplace', label: 'Local Marketplace', icon: ShoppingBag },
    { id: 'hospitality', label: 'Emergency & Health', icon: Heart },
    { id: 'alerts', label: 'Alerts/Updates', icon: Bell },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-green-700">Jharkhand Tourism</h2>
          <button
            onClick={onClose}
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
                  onSectionChange(item.id);
                  onClose();
                }}
                className={`
                  w-full flex items-center px-6 py-3 text-left transition-colors duration-200
                  ${activeSection === item.id 
                    ? 'bg-green-50 text-green-700 border-r-4 border-green-700' 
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
            onClick={onLogout}
            className="w-full flex items-center px-6 py-3 text-left text-red-600 hover:bg-red-50 transition-colors duration-200 mt-4 border-t border-gray-200"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Logout
          </button>
        </nav>
      </div>
    </>
  );
}