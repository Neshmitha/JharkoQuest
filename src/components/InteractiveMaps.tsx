import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, Search, X, Route, Clock, Car, Scaling as Walking, Bike, Info, Star, Camera, Play, ExternalLink, Compass, MapIcon as Map } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface Place {
  id: string;
  name: string;
  lat: number;
  lon: number;
  address: string;
  category?: string;
}

interface RouteInfo {
  distance: number;
  duration: number;
  geometry: number[][];
}

// Popular Jharkhand destinations
const popularPlaces: Place[] = [
  { id: '1', name: 'Hundru Falls', lat: 23.4241, lon: 85.5916, address: 'Ranchi, Jharkhand', category: 'waterfall' },
  { id: '2', name: 'Jagannath Temple', lat: 23.3441, lon: 85.3096, address: 'Ranchi, Jharkhand', category: 'temple' },
  { id: '3', name: 'Betla National Park', lat: 23.8833, lon: 84.1833, address: 'Latehar, Jharkhand', category: 'wildlife' },
  { id: '4', name: 'Parasnath Hills', lat: 23.9667, lon: 86.1667, address: 'Giridih, Jharkhand', category: 'mountain' },
  { id: '5', name: 'Dassam Falls', lat: 23.4667, lon: 85.5333, address: 'Taimara, Jharkhand', category: 'waterfall' },
  { id: '6', name: 'Netarhat', lat: 23.4667, lon: 84.2667, address: 'Latehar, Jharkhand', category: 'hill-station' },
  { id: '7', name: 'Jonha Falls', lat: 23.3167, lon: 85.4833, address: 'Ranchi, Jharkhand', category: 'waterfall' },
  { id: '8', name: 'Baidyanath Temple', lat: 24.4833, lon: 86.7, address: 'Deoghar, Jharkhand', category: 'temple' }
];

// Mock route data - sample route between popular places
const mockRouteGeometry = [
  [85.3096, 23.3441], // Jagannath Temple
  [85.3200, 23.3500],
  [85.3400, 23.3600],
  [85.3600, 23.3800],
  [85.4000, 23.4000],
  [85.4500, 23.4100],
  [85.5000, 23.4150],
  [85.5500, 23.4200],
  [85.5916, 23.4241]  // Hundru Falls
];

export default function InteractiveMaps() {
  const [selectedPlaces, setSelectedPlaces] = useState<Place[]>([
    popularPlaces[1], // Jagannath Temple
    popularPlaces[0]  // Hundru Falls
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [routeInfo, setRouteInfo] = useState<RouteInfo>({
    distance: 25.4,
    duration: 45,
    geometry: mockRouteGeometry
  });
  const [travelMode, setTravelMode] = useState<'drive' | 'walk' | 'bicycle'>('drive');
  const [mapCenter] = useState({ lat: 23.3441, lon: 85.3096 }); // Ranchi center
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [routeLayers, setRouteLayers] = useState<L.Polyline[]>([]);
  const [markers, setMarkers] = useState<L.Marker[]>([]);

  // Initialize map
  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      // Fix Leaflet default marker icons
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
      });

      // Initialize Leaflet map
      const leafletMap = L.map(mapRef.current).setView([mapCenter.lat, mapCenter.lon], 10);
      
      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(leafletMap);
      
      mapInstanceRef.current = leafletMap;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update markers when places change
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Clear existing markers
    markers.forEach(marker => mapInstanceRef.current!.removeLayer(marker));
    
    // Add new markers
    const newMarkers = selectedPlaces.map((place, index) => {
      const customIcon = L.divIcon({
        html: `<div class="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold border-2 border-white shadow-lg">${index + 1}</div>`,
        className: 'custom-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker([place.lat, place.lon], { icon: customIcon })
        .addTo(mapInstanceRef.current!)
        .bindPopup(`
          <div class="p-2">
            <h3 class="font-semibold text-gray-900">${place.name}</h3>
            <p class="text-sm text-gray-600">${place.address}</p>
            <p class="text-xs text-gray-500 mt-1">Stop ${index + 1}</p>
          </div>
        `);
      
      return marker;
    });
    
    setMarkers(newMarkers);

    // Fit map to show all markers
    if (selectedPlaces.length > 0) {
      const group = new L.featureGroup(newMarkers);
      mapInstanceRef.current!.fitBounds(group.getBounds().pad(0.1));
    }
  }, [selectedPlaces]);

  // Update route visualization
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Remove existing routes
    routeLayers.forEach(layer => {
      mapInstanceRef.current!.removeLayer(layer);
    });

    // Add new route if available
    if (routeInfo && routeInfo.geometry) {
      const newLayers: L.Polyline[] = [];
      
      // Convert coordinates from [lon, lat] to [lat, lon] for Leaflet
      const latLngs = routeInfo.geometry.map(coord => [coord[1], coord[0]] as [number, number]);
      
      const polyline = L.polyline(latLngs, {
        color: '#ef4444',
        weight: 4,
        opacity: 0.8,
        dashArray: '10, 5'
      }).addTo(mapInstanceRef.current!);
      
      // Add popup with route info
      polyline.bindPopup(`
        <div class="p-2">
          <h4 class="font-semibold text-gray-900">Route</h4>
          <p class="text-sm text-gray-600">Distance: ${routeInfo.distance} km</p>
          <p class="text-sm text-gray-600">Duration: ${routeInfo.duration} min</p>
          <p class="text-sm text-gray-500">${selectedPlaces.length} stops</p>
        </div>
      `);
      
      newLayers.push(polyline);
      setRouteLayers(newLayers);
    } else {
      setRouteLayers([]);
    }
  }, [routeInfo, selectedPlaces]);

  // Add place to route
  const addPlace = (place: Place) => {
    if (!selectedPlaces.find(p => p.id === place.id)) {
      setSelectedPlaces([...selectedPlaces, place]);
      setSearchQuery('');
    }
  };

  // Remove place from route
  const removePlace = (placeId: string) => {
    setSelectedPlaces(selectedPlaces.filter(p => p.id !== placeId));
  };

  // Clear all places
  const clearAll = () => {
    setSelectedPlaces([]);
    setRouteInfo(null);
  };

  // Start navigation
  const startNavigation = () => {
    if (selectedPlaces.length < 2) return;
    
    // Create Google Maps URL for navigation
    const origin = `${selectedPlaces[0].lat},${selectedPlaces[0].lon}`;
    const destination = `${selectedPlaces[selectedPlaces.length - 1].lat},${selectedPlaces[selectedPlaces.length - 1].lon}`;
    const waypoints = selectedPlaces.slice(1, -1).map(place => `${place.lat},${place.lon}`).join('|');
    
    const googleMapsUrl = `https://www.google.com/maps/dir/${origin}/${waypoints ? waypoints + '/' : ''}${destination}`;
    
    // Open in new tab
    window.open(googleMapsUrl, '_blank');
  };

  // Get current location
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          if (mapInstanceRef.current) {
            mapInstanceRef.current.setView([latitude, longitude], 12);
            
            // Add current location marker
            const currentLocationIcon = L.divIcon({
              html: `<div class="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>`,
              className: 'current-location-marker',
              iconSize: [16, 16],
              iconAnchor: [8, 8]
            });
            
            L.marker([latitude, longitude], { icon: currentLocationIcon })
              .addTo(mapInstanceRef.current)
              .bindPopup('Your current location')
              .openPopup();
          }
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  // Get travel mode icon
  const getTravelModeIcon = (mode: string) => {
    switch (mode) {
      case 'drive': return <Car className="h-4 w-4" />;
      case 'walk': return <Walking className="h-4 w-4" />;
      case 'bicycle': return <Bike className="h-4 w-4" />;
      default: return <Car className="h-4 w-4" />;
    }
  };

  // Get category icon
  const getCategoryIcon = (category?: string) => {
    switch (category) {
      case 'temple': return '🛕';
      case 'waterfall': return '💧';
      case 'mountain': return '⛰️';
      case 'wildlife': return '🦌';
      case 'hill-station': return '🏔️';
      default: return '📍';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Interactive Maps & Route Planning</h1>
        <p className="text-gray-600 mb-6">Plan your perfect route through Jharkhand's beautiful destinations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Controls */}
        <div className="lg:col-span-1 space-y-6">
          {/* Search Section */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Search className="h-5 w-5 mr-2 text-green-600" />
              Add Places
            </h3>
            
            <div className="relative mb-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for places in Jharkhand..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            {/* Popular Places */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Popular Destinations</h4>
              <div className="grid grid-cols-1 gap-2">
                {popularPlaces.map((place) => (
                  <button
                    key={place.id}
                    onClick={() => addPlace(place)}
                    className="text-left p-3 bg-gray-50 hover:bg-green-50 rounded-lg transition-colors duration-200"
                  >
                    <div className="flex items-center">
                      <span className="text-lg mr-2">{getCategoryIcon(place.category)}</span>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{place.name}</p>
                        <p className="text-xs text-gray-500">{place.address}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Travel Mode Selection */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Navigation className="h-5 w-5 mr-2 text-green-600" />
              Travel Mode
            </h3>
            
            <div className="grid grid-cols-3 gap-2">
              {[
                { mode: 'drive', label: 'Drive', icon: Car },
                { mode: 'walk', label: 'Walk', icon: Walking },
                { mode: 'bicycle', label: 'Bike', icon: Bike }
              ].map(({ mode, label, icon: Icon }) => (
                <button
                  key={mode}
                  onClick={() => setTravelMode(mode as any)}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                    travelMode === mode
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-5 w-5 mx-auto mb-1" />
                  <p className="text-sm font-medium">{label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Route Information */}
          {routeInfo && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Route className="h-5 w-5 mr-2 text-green-600" />
                Route Information
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center">
                    <Navigation className="h-4 w-4 text-green-600 mr-2" />
                    <span className="text-sm font-medium text-gray-700">Distance</span>
                  </div>
                  <span className="font-semibold text-green-700">
                    {routeInfo.distance} km
                  </span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 text-blue-600 mr-2" />
                    <span className="text-sm font-medium text-gray-700">Duration</span>
                  </div>
                  <span className="font-semibold text-blue-700">
                    {routeInfo.duration} min
                  </span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center">
                    {getTravelModeIcon(travelMode)}
                    <span className="text-sm font-medium text-gray-700 ml-2">Mode</span>
                  </div>
                  <span className="font-semibold text-purple-700 capitalize">
                    {travelMode}
                  </span>
                </div>
                
                {/* Navigation Button */}
                <button
                  onClick={startNavigation}
                  disabled={selectedPlaces.length < 2}
                  className="w-full mt-4 px-4 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Navigation
                  <ExternalLink className="h-3 w-3 ml-2" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Map and Selected Places */}
        <div className="lg:col-span-2 space-y-6">
          {/* Map */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Route Map</h3>
                {selectedPlaces.length > 0 && (
                  <button
                    onClick={clearAll}
                    className="px-3 py-1 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors duration-200"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>
            <div ref={mapRef} className="h-96"></div>
          </div>
          
          {/* Map Controls */}
          <div className="bg-white rounded-xl shadow-md p-4">
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={getCurrentLocation}
                className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center"
              >
                <Compass className="h-3 w-3 mr-1" />
                My Location
              </button>
              <button
                onClick={() => mapInstanceRef.current?.setView([23.3441, 85.3096], 8)}
                className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
              >
                <Map className="h-3 w-3 mr-1 inline" />
                Reset View
              </button>
              <button
                onClick={() => {
                  if (selectedPlaces.length > 0 && mapInstanceRef.current) {
                    const group = new L.featureGroup(markers);
                    mapInstanceRef.current.fitBounds(group.getBounds().pad(0.1));
                  }
                }}
                className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
              >
                Fit to Route
              </button>
            </div>
          </div>

          {/* Selected Places */}
          {selectedPlaces.length > 0 && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-green-600" />
                Selected Places ({selectedPlaces.length})
              </h3>
              
              <div className="space-y-3">
                {selectedPlaces.map((place, index) => (
                  <div key={place.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                        {index + 1}
                      </div>
                      <div>
                        <div className="flex items-center">
                          <span className="text-lg mr-2">{getCategoryIcon(place.category)}</span>
                          <p className="font-medium text-gray-900">{place.name}</p>
                        </div>
                        <p className="text-sm text-gray-500">{place.address}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => removePlace(place.id)}
                      className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {selectedPlaces.length >= 2 && (
                <div className="mt-4 p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center text-green-700">
                    <Info className="h-4 w-4 mr-2" />
                    <p className="text-sm font-medium">
                      Sample route displayed! Click "Start Navigation" to open in Google Maps.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Travel Tips */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Star className="h-5 w-5 mr-2 text-yellow-500" />
              Travel Tips for Jharkhand
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <Clock className="h-4 w-4 text-blue-600 mr-2" />
                  <h4 className="font-medium text-blue-900">Best Time to Visit</h4>
                </div>
                <p className="text-sm text-blue-700">October to March for pleasant weather</p>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <Camera className="h-4 w-4 text-green-600 mr-2" />
                  <h4 className="font-medium text-green-900">Photography</h4>
                </div>
                <p className="text-sm text-green-700">Early morning light is perfect for waterfalls</p>
              </div>
              
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <MapPin className="h-4 w-4 text-purple-600 mr-2" />
                  <h4 className="font-medium text-purple-900">Local Transport</h4>
                </div>
                <p className="text-sm text-purple-700">Hire local guides for tribal areas</p>
              </div>
              
              <div className="p-4 bg-orange-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <Info className="h-4 w-4 text-orange-600 mr-2" />
                  <h4 className="font-medium text-orange-900">Safety</h4>
                </div>
                <p className="text-sm text-orange-700">Carry water and snacks for long routes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}