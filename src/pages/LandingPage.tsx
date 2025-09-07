import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star, Users, Camera, ChevronRight, Play, Award, Heart, Mountain, Waves, TreePine, Sun, Moon, ArrowRight, Sparkles, Globe, Calendar, Shield, Phone } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const heroImages = [
    {
      url: "https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg",
      title: "Majestic Waterfalls",
      subtitle: "Discover cascading beauty"
    },
    {
      url: "https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg",
      title: "Sacred Temples",
      subtitle: "Spiritual journeys await"
    },
    {
      url: "https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg",
      title: "Wildlife Adventures",
      subtitle: "Nature's untamed beauty"
    }
  ];

  const features = [
    {
      icon: MapPin,
      title: "Natural Wonders",
      description: "Explore pristine forests, stunning waterfalls, and scenic hill stations that showcase nature's artistry",
      color: "from-green-400 to-emerald-600",
      bgColor: "bg-green-50",
      iconColor: "text-green-600"
    },
    {
      icon: Users,
      title: "Rich Heritage",
      description: "Experience vibrant tribal traditions, festivals, and authentic cultural encounters",
      color: "from-amber-400 to-orange-600",
      bgColor: "bg-amber-50",
      iconColor: "text-amber-600"
    },
    {
      icon: Star,
      title: "Wildlife Safari",
      description: "Encounter tigers, elephants, and diverse wildlife in their natural habitat",
      color: "from-blue-400 to-indigo-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      icon: Camera,
      title: "Photography",
      description: "Capture breathtaking landscapes, cultural moments, and unforgettable memories",
      color: "from-purple-400 to-pink-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600"
    }
  ];

  const destinations = [
    {
      name: "Hundru Falls",
      image: "https://images.pexels.com/photos/1831234/pexels-photo-1831234.jpeg",
      description: "98-meter spectacular waterfall",
      rating: 4.8,
      visitors: "2.3K"
    },
    {
      name: "Baidyanath Temple",
      image: "https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg",
      description: "Sacred Jyotirlinga temple",
      rating: 4.9,
      visitors: "1.8K"
    },
    {
      name: "Betla National Park",
      image: "https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg",
      description: "Wildlife sanctuary paradise",
      rating: 4.7,
      visitors: "1.5K"
    }
  ];

  const stats = [
    { number: "50+", label: "Destinations", icon: MapPin },
    { number: "10K+", label: "Happy Travelers", icon: Users },
    { number: "4.8", label: "Average Rating", icon: Star },
    { number: "24/7", label: "Support", icon: Shield }
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const FloatingElement = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
    <div 
      className={`animate-float ${className}`}
      style={{ 
        animationDelay: `${delay}s`,
        animationDuration: '6s'
      }}
    >
      {children}
    </div>
  );

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-pink-200/30 to-pink-300/30 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-pink-300/25 to-pink-400/25 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-gradient-to-r from-pink-400/20 to-pink-500/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-1/3 right-1/3 w-28 h-28 bg-gradient-to-r from-pink-200/25 to-pink-300/25 rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/3 left-1/3 w-36 h-36 bg-gradient-to-r from-pink-300/20 to-pink-400/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Slider */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
              }`}
            >
              <img
                className="w-full h-full object-cover"
                src={image.url}
                alt={image.title}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
            </div>
          ))}
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${4 + Math.random() * 4}s`
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto py-32 px-4 sm:px-6 lg:px-8 z-10">
          <div className="text-center">
            <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6 animate-bounce">
                <Sparkles className="h-4 w-4 mr-2" />
                Discover the Heart of India
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
                <span className="bg-gradient-to-r from-white via-pink-100 to-white bg-clip-text text-transparent animate-pulse">
                  JharkoQuest
                </span>
                <br />
                <span className="text-3xl md:text-5xl font-light">Tourism</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-pink-100 mb-8 max-w-3xl mx-auto leading-relaxed">
                {heroImages[currentSlide].subtitle} in the Land of Forests, Waterfalls, and Rich Tribal Heritage
              </p>
              
              <p className="text-lg text-pink-200 mb-12 max-w-2xl mx-auto opacity-90">
                Experience the untouched natural beauty, vibrant culture, and warm hospitality 
                of Jharkhand - where every journey tells a story.
              </p>
            </div>
            
            <div className={`flex flex-col sm:flex-row gap-6 justify-center transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <button
                onClick={() => navigate('/login')}
                className="group px-8 py-4 bg-white text-pink-700 font-semibold rounded-full hover:bg-pink-50 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300 shadow-2xl transform hover:shadow-3xl flex items-center justify-center"
              >
                <span>Login</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigate('/signup')}
                className="group px-8 py-4 bg-gradient-to-r from-pink-600 to-pink-700 text-white font-semibold rounded-full hover:from-pink-500 hover:to-pink-600 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-500/30 transition-all duration-300 shadow-2xl transform hover:shadow-3xl flex items-center justify-center"
              >
                <span>Start Journey</span>
                <Sparkles className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 right-8 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-gradient-to-r from-pink-50 to-pink-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ec4899%22 fill-opacity=%220.05%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <FloatingElement key={index} delay={index * 0.2} className="text-center group">
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-pink-100">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:rotate-12 transition-transform">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                    <div className="text-gray-600 font-medium">{stat.label}</div>
                  </div>
                </FloatingElement>
              );
            })}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-pink-100 rounded-full text-pink-700 text-sm font-medium mb-6">
              <Heart className="h-4 w-4 mr-2" />
              Why Choose Jharkhand?
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Unforgettable Experiences
              <br />
              <span className="bg-gradient-to-r from-pink-600 to-pink-700 bg-clip-text text-transparent">
                Await You
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From pristine forests to magnificent waterfalls, Jharkhand offers extraordinary adventures for every traveler
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <FloatingElement key={index} delay={index * 0.1} className="group">
                  <div className={`${feature.bgColor} rounded-2xl p-8 h-full hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 border border-gray-100 relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
                    
                    <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300 shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    
                    <div className="mt-6 flex items-center text-pink-600 font-medium group-hover:translate-x-2 transition-transform">
                      <span className="text-sm">Explore more</span>
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </div>
                  </div>
                </FloatingElement>
              );
            })}
          </div>
        </div>
      </div>

      {/* Popular Destinations */}
      <div className="py-20 bg-gradient-to-br from-gray-50 to-pink-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%22100%22 height=%22100%22 viewBox=%220 0 100 100%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cpath d=%22M50 50m-25 0a25 25 0 1 1 50 0a25 25 0 1 1 -50 0%22 fill=%22none%22 stroke=%22%23ec4899%22 stroke-width=%220.5%22 opacity=%220.1%22/%3E%3C/svg%3E')] opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-pink-100 rounded-full text-pink-700 text-sm font-medium mb-6">
              <Mountain className="h-4 w-4 mr-2" />
              Popular Destinations
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
              Must-Visit
              <br />
              <span className="bg-gradient-to-r from-pink-600 to-pink-700 bg-clip-text text-transparent">
                Hidden Gems
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {destinations.map((destination, index) => (
              <FloatingElement key={index} delay={index * 0.2} className="group">
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-4">
                  <div className="relative overflow-hidden">
                    <img 
                      src={destination.image} 
                      alt={destination.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span className="text-sm font-medium">{destination.rating}</span>
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="flex items-center text-sm">
                        <Users className="h-4 w-4 mr-1" />
                        <span>{destination.visitors} visitors</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{destination.name}</h3>
                    <p className="text-gray-600 mb-4">{destination.description}</p>
                    
                    <button className="w-full bg-gradient-to-r from-pink-600 to-pink-700 text-white font-medium py-3 rounded-xl hover:from-pink-500 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center group">
                      <span>Explore Now</span>
                      <Play className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </FloatingElement>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative bg-gradient-to-r from-pink-600 via-pink-700 to-pink-800 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23ffffff%22 fill-opacity=%220.1%22%3E%3Cpath d=%22M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
          
          {/* Animated Elements */}
          <FloatingElement delay={0} className="absolute top-10 left-10">
            <TreePine className="h-8 w-8 text-white/20" />
          </FloatingElement>
          <FloatingElement delay={2} className="absolute top-20 right-20">
            <Mountain className="h-12 w-12 text-white/20" />
          </FloatingElement>
          <FloatingElement delay={4} className="absolute bottom-20 left-1/4">
            <Waves className="h-10 w-10 text-white/20" />
          </FloatingElement>
        </div>
        
        <div className="relative max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-6">
              <Globe className="h-4 w-4 mr-2" />
              Join the Adventure
            </div>
            
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Start Your Jharkhand
              <br />
              <span className="text-pink-200">Adventure Today</span>
            </h2>
            
            <p className="text-xl text-pink-100 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join thousands of travelers who have discovered the magic of Jharkhand. 
              Create your account and begin planning your perfect trip.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => navigate('/signup')}
              className="group px-10 py-4 bg-white text-pink-700 font-bold rounded-full hover:bg-pink-50 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300 shadow-2xl transform hover:shadow-3xl flex items-center"
            >
              <span>Get Started Now</span>
              <Sparkles className="ml-3 h-5 w-5 group-hover:rotate-12 transition-transform" />
            </button>
            
            <div className="flex items-center text-white/90">
              <div className="flex -space-x-2 mr-4">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-10 h-10 bg-white/20 rounded-full border-2 border-white/30 flex items-center justify-center">
                    <Users className="h-4 w-4" />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="text-sm font-medium">10,000+ Happy Travelers</div>
                <div className="text-xs text-pink-200">Join our community</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-pink-400 to-pink-500 bg-clip-text text-transparent">
                JharkoQuest Tourism
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Discover the beauty of India's heartland. Experience authentic culture, 
                pristine nature, and warm hospitality in Jharkhand.
              </p>
              <div className="flex space-x-4">
                {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                  <div key={social} className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors cursor-pointer">
                    <div className="w-5 h-5 bg-gray-400 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-300">
                {['Destinations', 'Tours', 'Hotels', 'Activities', 'Travel Guide'].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-green-400 transition-colors flex items-center">
                      <ChevronRight className="h-3 w-3 mr-1" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-3 text-pink-400" />
                  <span>+91-651-2446-441</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-3 text-pink-400" />
                  <span>Ranchi, Jharkhand</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-3 text-pink-400" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 flex items-center justify-center">
              <Heart className="h-4 w-4 text-red-500 mr-2" />
              © 2025 JharkoQuest Tourism. Made with love for travelers.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-10px) rotate(1deg); }
          66% { transform: translateY(-5px) rotate(-1deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}