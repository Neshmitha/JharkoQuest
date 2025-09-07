import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Navigation, 
  Heart, 
  AlertTriangle, 
  MessageSquare, 
  Clock, 
  Star,
  ExternalLink,
  Shield,
  Zap,
  Users,
  Car,
  Compass,
  Send,
  Copy,
  CheckCircle
} from 'lucide-react';

interface Location {
  lat: number;
  lon: number;
}

interface Hospital {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: number;
  rating: number;
  type: 'Government' | 'Private' | 'Specialty';
  services: string[];
  emergency24x7: boolean;
  lat: number;
  lon: number;
}

interface EmergencyContact {
  name: string;
  number: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
}

// Mock hospital data for Jharkhand
const mockHospitals: Hospital[] = [
  {
    id: '1',
    name: 'Rajendra Institute of Medical Sciences (RIMS)',
    address: 'Bariatu, Ranchi, Jharkhand 834009',
    phone: '+91-651-2451070',
    distance: 2.5,
    rating: 4.2,
    type: 'Government',
    services: ['Emergency', 'Cardiology', 'Neurology', 'Orthopedics', 'ICU'],
    emergency24x7: true,
    lat: 23.3441,
    lon: 85.3096
  },
  {
    id: '2',
    name: 'Medanta Ranchi',
    address: 'Irba, Ranchi, Jharkhand 835217',
    phone: '+91-651-6677777',
    distance: 8.2,
    rating: 4.6,
    type: 'Private',
    services: ['Emergency', 'Multi-specialty', 'Surgery', 'Diagnostics', 'Pharmacy'],
    emergency24x7: true,
    lat: 23.4241,
    lon: 85.4396
  },
  {
    id: '3',
    name: 'Brahmanand Narain Singh Sinha Institute',
    address: 'Kadru, Ranchi, Jharkhand 834002',
    phone: '+91-651-2480009',
    distance: 4.1,
    rating: 3.8,
    type: 'Government',
    services: ['Emergency', 'General Medicine', 'Surgery', 'Pediatrics'],
    emergency24x7: true,
    lat: 23.3241,
    lon: 85.3296
  },
  {
    id: '4',
    name: 'Orchid Medical Centre',
    address: 'Circular Road, Ranchi, Jharkhand 834001',
    phone: '+91-651-2331234',
    distance: 1.8,
    rating: 4.1,
    type: 'Private',
    services: ['Emergency', 'Diagnostics', 'General Medicine', 'Pharmacy'],
    emergency24x7: true,
    lat: 23.3541,
    lon: 85.3196
  },
  {
    id: '5',
    name: 'Tata Main Hospital',
    address: 'Northern Town, Jamshedpur, Jharkhand 831001',
    phone: '+91-657-2426825',
    distance: 135.0,
    rating: 4.3,
    type: 'Private',
    services: ['Emergency', 'Multi-specialty', 'Trauma Care', 'ICU'],
    emergency24x7: true,
    lat: 22.8046,
    lon: 86.2029
  }
];

const emergencyContacts: EmergencyContact[] = [
  {
    name: 'Police Emergency',
    number: '100',
    description: 'For immediate police assistance',
    icon: Shield,
    color: 'bg-blue-500'
  },
  {
    name: 'Medical Emergency',
    number: '108',
    description: 'Ambulance and medical emergency',
    icon: Heart,
    color: 'bg-red-500'
  },
  {
    name: 'Fire Emergency',
    number: '101',
    description: 'Fire department emergency',
    icon: Zap,
    color: 'bg-orange-500'
  },
  {
    name: 'Tourist Helpline',
    number: '1363',
    description: 'Tourist assistance and information',
    icon: Users,
    color: 'bg-green-500'
  },
  {
    name: 'Disaster Management',
    number: '1070',
    description: 'Natural disaster and rescue operations',
    icon: AlertTriangle,
    color: 'bg-purple-500'
  },
  {
    name: 'Women Helpline',
    number: '1091',
    description: 'Women safety and assistance',
    icon: Users,
    color: 'bg-pink-500'
  }
];

export default function HospitalityEmergency() {
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const [locationError, setLocationError] = useState<string>('');
  const [hospitals, setHospitals] = useState<Hospital[]>(mockHospitals);
  const [loading, setLoading] = useState(false);
  const [emergencyMessage, setEmergencyMessage] = useState('');
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [copiedNumber, setCopiedNumber] = useState<string>('');

  useEffect(() => {
    getCurrentLocation();
  }, []);

  useEffect(() => {
    if (currentLocation) {
      updateHospitalDistances(currentLocation);
    }
  }, [currentLocation]);

  const getCurrentLocation = () => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lon: position.coords.longitude
          };
          setCurrentLocation(location);
          setLocationError('');
          setLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocationError('Unable to get your location. Showing Jharkhand hospitals sorted by general proximity.');
          // Use Ranchi as default location
          const defaultLocation = { lat: 23.3441, lon: 85.3096 };
          setCurrentLocation(defaultLocation);
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 60000
        }
      );
    } else {
      setLocationError('Geolocation not supported. Showing Jharkhand hospitals.');
      const defaultLocation = { lat: 23.3441, lon: 85.3096 };
      setCurrentLocation(defaultLocation);
      setLoading(false);
    }
  };

  const updateHospitalDistances = (location: Location) => {
    const updatedHospitals = mockHospitals.map(hospital => ({
      ...hospital,
      distance: calculateDistance(location.lat, location.lon, hospital.lat, hospital.lon)
    })).sort((a, b) => a.distance - b.distance);
    
    setHospitals(updatedHospitals);
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    return Math.round(distance * 10) / 10;
  };

  const navigateToHospital = (hospital: Hospital) => {
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${hospital.lat},${hospital.lon}&travelmode=driving`;
    window.open(googleMapsUrl, '_blank');
  };

  const callHospital = (phone: string) => {
    window.open(`tel:${phone}`, '_self');
  };

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedNumber(text);
      setTimeout(() => setCopiedNumber(''), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const sendWhatsAppAlert = (hospital?: Hospital) => {
    const location = currentLocation ? `${currentLocation.lat},${currentLocation.lon}` : 'Location unavailable';
    const hospitalInfo = hospital ? `\n\nNearest Hospital: ${hospital.name}\nAddress: ${hospital.address}\nPhone: ${hospital.phone}` : '';
    
    const message = emergencyMessage || 
      `🚨 EMERGENCY ALERT 🚨\n\nI need immediate assistance!\n\nMy current location: https://maps.google.com/?q=${location}${hospitalInfo}\n\nPlease contact me immediately or call emergency services.\n\nSent from Jharkhand Tourism App`;
    
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const sendSMSAlert = (hospital?: Hospital) => {
    const location = currentLocation ? `${currentLocation.lat},${currentLocation.lon}` : 'Location unavailable';
    const hospitalInfo = hospital ? ` Nearest Hospital: ${hospital.name}, ${hospital.phone}` : '';
    
    const message = emergencyMessage || 
      `EMERGENCY: I need help! Location: https://maps.google.com/?q=${location}${hospitalInfo}`;
    
    const smsUrl = `sms:?body=${encodeURIComponent(message)}`;
    window.open(smsUrl, '_self');
  };

  const getHospitalTypeColor = (type: string) => {
    switch (type) {
      case 'Government': return 'bg-blue-100 text-blue-800';
      case 'Private': return 'bg-green-100 text-green-800';
      case 'Specialty': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4 flex items-center">
          <Heart className="h-8 w-8 mr-3 text-red-500" />
          Emergency & Health Services
        </h1>
        <p className="text-gray-600 mb-6">Your safety companion for Jharkhand travel - find nearby hospitals, emergency contacts, and instant help</p>
      </div>

      {/* Location Status */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <MapPin className="h-5 w-5 mr-2 text-blue-600" />
            Your Location
          </h2>
          <button
            onClick={getCurrentLocation}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center disabled:opacity-50"
          >
            <Compass className="h-4 w-4 mr-2" />
            {loading ? 'Detecting...' : 'Refresh Location'}
          </button>
        </div>
        
        {locationError ? (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg">
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2" />
              <span>{locationError}</span>
            </div>
          </div>
        ) : currentLocation ? (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2" />
              <span>Location detected - Hospitals sorted by distance</span>
            </div>
            <p className="text-sm mt-1">
              Your location: {currentLocation.lat.toFixed(4)}, {currentLocation.lon.toFixed(4)}
            </p>
          </div>
        ) : null}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Emergency Contacts */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Phone className="h-5 w-5 mr-2 text-red-600" />
              Emergency Contacts
            </h2>
            
            <div className="space-y-3">
              {emergencyContacts.map((contact) => {
                const Icon = contact.icon;
                return (
                  <div key={contact.number} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 ${contact.color} rounded-full flex items-center justify-center mr-3`}>
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{contact.name}</p>
                        <p className="text-sm text-gray-600">{contact.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => copyToClipboard(contact.number, 'number')}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                        title="Copy number"
                      >
                        {copiedNumber === contact.number ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        onClick={() => callHospital(contact.number)}
                        className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                      >
                        Call
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Alert */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <MessageSquare className="h-5 w-5 mr-2 text-green-600" />
              Quick Alert
            </h2>
            
            <textarea
              value={emergencyMessage}
              onChange={(e) => setEmergencyMessage(e.target.value)}
              placeholder="Type your emergency message (optional - default message will be used)"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              rows={3}
            />
            
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => sendWhatsAppAlert()}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                WhatsApp
              </button>
              <button
                onClick={() => sendSMSAlert()}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
              >
                <Send className="h-4 w-4 mr-2" />
                SMS
              </button>
            </div>
          </div>
        </div>

        {/* Nearby Hospitals */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <Heart className="h-5 w-5 mr-2 text-red-600" />
              Nearby Hospitals & Medical Centers
            </h2>
            
            <div className="space-y-4">
              {hospitals.map((hospital) => (
                <div key={hospital.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 mr-3">{hospital.name}</h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getHospitalTypeColor(hospital.type)}`}>
                          {hospital.type}
                        </span>
                        {hospital.emergency24x7 && (
                          <span className="ml-2 px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
                            24x7 Emergency
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm mb-2 flex items-center">
                        <MapPin className="h-4 w-4 mr-1" />
                        {hospital.address}
                      </p>
                      <div className="flex items-center mb-2">
                        <div className="flex items-center mr-4">
                          <Navigation className="h-4 w-4 mr-1 text-blue-600" />
                          <span className="text-sm font-medium text-blue-600">
                            {hospital.distance < 1 ? 
                              `${Math.round(hospital.distance * 1000)}m away` : 
                              `${hospital.distance} km away`
                            }
                          </span>
                        </div>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 mr-1 text-yellow-500" />
                          <span className="text-sm text-gray-600">{hospital.rating}/5</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <p className="text-sm text-gray-600 mb-2">Services:</p>
                    <div className="flex flex-wrap gap-1">
                      {hospital.services.map((service) => (
                        <span key={service} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="h-4 w-4 mr-1" />
                      <span>{hospital.phone}</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => copyToClipboard(hospital.phone, 'hospital')}
                        className="px-3 py-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors text-sm"
                        title="Copy phone number"
                      >
                        {copiedNumber === hospital.phone ? (
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        onClick={() => callHospital(hospital.phone)}
                        className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium flex items-center"
                      >
                        <Phone className="h-3 w-3 mr-1" />
                        Call
                      </button>
                      <button
                        onClick={() => navigateToHospital(hospital)}
                        className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center"
                      >
                        <Navigation className="h-3 w-3 mr-1" />
                        Navigate
                      </button>
                      <button
                        onClick={() => sendWhatsAppAlert(hospital)}
                        className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium flex items-center"
                      >
                        <MessageSquare className="h-3 w-3 mr-1" />
                        Alert
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Safety Tips */}
      <div className="mt-8 bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Shield className="h-5 w-5 mr-2 text-green-600" />
          Travel Safety Tips for Jharkhand
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Heart className="h-5 w-5 text-blue-600 mr-2" />
              <h3 className="font-medium text-blue-900">Health Precautions</h3>
            </div>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Carry basic first aid kit</li>
              <li>• Stay hydrated in hot weather</li>
              <li>• Use insect repellent in forests</li>
              <li>• Get travel insurance</li>
            </ul>
          </div>
          
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <MapPin className="h-5 w-5 text-green-600 mr-2" />
              <h3 className="font-medium text-green-900">Location Safety</h3>
            </div>
            <ul className="text-sm text-green-800 space-y-1">
              <li>• Share your itinerary</li>
              <li>• Keep emergency contacts handy</li>
              <li>• Avoid isolated areas at night</li>
              <li>• Travel in groups when possible</li>
            </ul>
          </div>
          
          <div className="bg-yellow-50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Phone className="h-5 w-5 text-yellow-600 mr-2" />
              <h3 className="font-medium text-yellow-900">Communication</h3>
            </div>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• Keep phone charged</li>
              <li>• Download offline maps</li>
              <li>• Learn basic Hindi phrases</li>
              <li>• Save emergency numbers</li>
            </ul>
          </div>
          
          <div className="bg-purple-50 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Car className="h-5 w-5 text-purple-600 mr-2" />
              <h3 className="font-medium text-purple-900">Transportation</h3>
            </div>
            <ul className="text-sm text-purple-800 space-y-1">
              <li>• Use registered taxis/cabs</li>
              <li>• Check vehicle condition</li>
              <li>• Carry cash for remote areas</li>
              <li>• Plan routes in advance</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}