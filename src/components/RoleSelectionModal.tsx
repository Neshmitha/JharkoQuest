import React from 'react';
import { Users, MapPin, X } from 'lucide-react';
import { UserRole } from '../types/user';

interface RoleSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRole: (role: UserRole) => void;
  title: string;
}

export default function RoleSelectionModal({ isOpen, onClose, onSelectRole, title }: RoleSelectionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative animate-in fade-in duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-6 w-6" />
        </button>
        
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
          <p className="text-gray-600">Choose your role to get started</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => onSelectRole('tourist')}
            className="w-full p-6 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all duration-200 group"
          >
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                  <MapPin className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900">Tourist</h3>
                <p className="text-gray-600">Explore destinations, plan trips, and discover Jharkhand</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => onSelectRole('official')}
            className="w-full p-6 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 group"
          >
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900">Tourism Official</h3>
                <p className="text-gray-600">Monitor tourism trends and manage platform analytics</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => onSelectRole('provider')}
            className="w-full p-6 border-2 border-gray-200 rounded-lg hover:border-amber-500 hover:bg-amber-50 transition-all duration-200 group"
          >
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center group-hover:bg-amber-200 transition-colors">
                  <Users className="h-6 w-6 text-amber-600" />
                </div>
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900">Local Provider</h3>
                <p className="text-gray-600">Offer services, manage bookings, and help tourists</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}