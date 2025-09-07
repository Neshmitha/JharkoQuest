import React, { useState } from 'react';
import { Calendar, MapPin, Users, DollarSign, Clock, Download, Share2, Plus, X, Star, Sunrise, Mountain, Camera, TreePine, Utensils, Car, Plane, Hotel, AlertTriangle, CheckCircle, Info, Sun, Cloud, CloudRain, Snowflake, Package, Eye, Activity, Navigation } from 'lucide-react';

interface TravelPreferences {
  duration: string;
  budget: string;
  travelers: string;
  accommodation: string;
  transport: string;
  interests: string[];
  season: string;
  customPlaces: string[];
}

interface MockPackage {
  id: string;
  title: string;
  duration: string;
  route: string;
  places: string[];
  highlights: string[];
  bestTime: string;
  transport: string;
  accommodation: string[];
  estimatedCost: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
}

const mockPackages: MockPackage[] = [
  {
    id: '1',
    title: 'Ranchi-Netarhat-Betla Adventure',
    duration: '2 Nights - 3 Days',
    route: 'Ranchi → Netarhat → Betla → Ranchi',
    places: ['Ranchi', 'Netarhat', 'Betla National Park'],
    highlights: ['Wildlife Safari', 'Sunrise/Sunset Views', 'Trekking', 'Rock Climbing'],
    bestTime: 'October to March',
    transport: 'Ranchi Airport/Railway Station',
    accommodation: ['Hotel Ranchi Ashok', 'Hotel Capitol Hill', 'Forest Rest House'],
    estimatedCost: '₹8,000 - ₹12,000 per person',
    difficulty: 'Moderate'
  },
  {
    id: '2',
    title: 'Ranchi-Jamshedpur-Ghatshila Circuit',
    duration: '1 Night - 2 Days',
    route: 'Ranchi → Jamshedpur → Ghatshila → Ranchi',
    places: ['Ranchi', 'Jamshedpur', 'Ghatshila'],
    highlights: ['Industrial Heritage', 'Lake Boating', 'Hill Trekking', 'Steel Plant Visit'],
    bestTime: 'October to March',
    transport: 'Ranchi Airport, Jamshedpur Railway Station',
    accommodation: ['Hotel Jamshedpur', 'Hotel Ghatshila'],
    estimatedCost: '₹5,000 - ₹8,000 per person',
    difficulty: 'Easy'
  },
  {
    id: '3',
    title: 'Deoghar Spiritual Journey',
    duration: '3 Days',
    route: 'Deoghar → Trikuta Hills → Nandan Pahar',
    places: ['Deoghar', 'Trikuta Hills', 'Nandan Pahar', 'Hathi Pahar'],
    highlights: ['Baidyanath Temple', 'Spiritual Experience', 'Hill Trekking', 'Ashram Visit'],
    bestTime: 'October to March',
    transport: 'Deoghar Airport/Railway Station',
    accommodation: ['Hotel Deoghar', 'Hotel Baidyanath'],
    estimatedCost: '₹6,000 - ₹9,000 per person',
    difficulty: 'Easy'
  },
  {
    id: '4',
    title: 'Hazaribagh Wildlife Explorer',
    duration: '3 Days',
    route: 'Hazaribagh → Isko Village → Rajarappa',
    places: ['Hazaribagh', 'Isko Village', 'Rajarappa', 'Canary Hill'],
    highlights: ['Wildlife Safari', 'Scenic Views', 'Village Experience', 'Temple Visit'],
    bestTime: 'October to March',
    transport: 'Ranchi Airport, Hazaribagh Railway Station',
    accommodation: ['Hotel Hazaribagh', 'Hotel Canary Hill'],
    estimatedCost: '₹7,000 - ₹10,000 per person',
    difficulty: 'Moderate'
  },
  {
    id: '5',
    title: 'Ranchi City & Waterfalls',
    duration: '2 Days',
    route: 'Ranchi → Hundru Falls → Dassam Falls',
    places: ['Ranchi', 'Hundru Falls', 'Dassam Falls', 'Jonha Falls'],
    highlights: ['Waterfall Photography', 'City Temples', 'Adventure Sports', 'Local Culture'],
    bestTime: 'October to March',
    transport: 'Ranchi Airport/Railway Station',
    accommodation: ['Hotel Ranchi Ashok', 'Hotel Capitol Hill'],
    estimatedCost: '₹4,000 - ₹7,000 per person',
    difficulty: 'Easy'
  }
];

const popularPlaces = [
  'Hundru Falls', 'Jagannath Temple', 'Betla National Park', 'Parasnath Hills',
  'Dassam Falls', 'Netarhat', 'Jonha Falls', 'Baidyanath Temple', 'Pahari Mandir',
  'Jamshedpur', 'Ghatshila', 'Hazaribagh Wildlife Sanctuary', 'Deoghar',
  'Ranchi Lake', 'Trikuta Hills', 'Canary Hill', 'Dimna Lake'
];

const interestOptions = [
  'Adventure Sports', 'Wildlife Safari', 'Temple Visits', 'Waterfall Photography',
  'Trekking', 'Cultural Experiences', 'Local Cuisine', 'Tribal Heritage'
];

export default function ItineraryPlanning() {
  const [preferences, setPreferences] = useState<TravelPreferences>({
    duration: '3',
    budget: 'medium',
    travelers: '2',
    accommodation: 'hotel',
    transport: 'car',
    interests: [],
    season: 'winter',
    customPlaces: []
  });

  const [newPlace, setNewPlace] = useState('');
  const [selectedPackage, setSelectedPackage] = useState<MockPackage | null>(null);
  const [generatedItinerary, setGeneratedItinerary] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'preferences' | 'packages' | 'itinerary' | 'guide'>('preferences');

  const addCustomPlace = () => {
    if (newPlace.trim() && !preferences.customPlaces.includes(newPlace.trim())) {
      setPreferences(prev => ({
        ...prev,
        customPlaces: [...prev.customPlaces, newPlace.trim()]
      }));
      setNewPlace('');
    }
  };

  const removeCustomPlace = (place: string) => {
    setPreferences(prev => ({
      ...prev,
      customPlaces: prev.customPlaces.filter(p => p !== place)
    }));
  };

  const addPopularPlace = (place: string) => {
    if (!preferences.customPlaces.includes(place)) {
      setPreferences(prev => ({
        ...prev,
        customPlaces: [...prev.customPlaces, place]
      }));
    }
  };

  const toggleInterest = (interest: string) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const generateDetailedItinerary = (pkg: MockPackage) => {
    const itineraries = {
      '1': `# 🏔️ Ranchi-Netarhat-Betla Adventure Guide
## 📅 3-Day Detailed Itinerary

### Day 1: Ranchi Exploration & Journey to Netarhat
**Morning (8:00 AM - 12:00 PM)**
- 🕗 8:00 AM: Arrival at Ranchi Airport/Railway Station
- 🚗 8:30 AM: Check-in at Hotel Capitol Hill, Ranchi
- 🍳 9:30 AM: Traditional breakfast at hotel
- 🛕 10:30 AM: Visit Pahari Mandir (Hill Temple) - Panoramic city views
- 📸 11:30 AM: Photography session at Ratu Fort ruins

**Afternoon (12:00 PM - 6:00 PM)**
- 🍽️ 12:30 PM: Lunch at local restaurant (₹300-500)
- 🛕 2:00 PM: Jagannath Temple visit - Spiritual experience
- 🎢 3:30 PM: Fun Castle amusement park (optional)
- 🚗 4:30 PM: Depart for Netarhat (3-hour drive)
- 🏨 7:30 PM: Check-in at Forest Rest House, Netarhat

**Evening (6:00 PM - 10:00 PM)**
- 🌅 6:00 PM: Netarhat Sunset Point - "Queen of Chotanagpur"
- 🍽️ 8:00 PM: Dinner at rest house (₹400-600)
- 🔥 9:00 PM: Bonfire and local folk stories
- 💤 10:00 PM: Rest for early sunrise

### Day 2: Netarhat Adventures & Betla Wildlife
**Early Morning (5:00 AM - 9:00 AM)**
- 🌅 5:30 AM: Sunrise viewing at Netarhat - Breathtaking views
- ☕ 7:00 AM: Hot tea and light breakfast
- 🥾 7:30 AM: Trekking around Netarhat Dam
- 🧗 8:30 AM: Rock climbing session (guided)

**Morning to Afternoon (9:00 AM - 6:00 PM)**
- 🍳 9:00 AM: Full breakfast at rest house
- 🚗 10:00 AM: Depart for Betla National Park (2-hour drive)
- 🏨 12:00 PM: Check-in at Betla Forest Lodge
- 🍽️ 1:00 PM: Lunch at lodge (₹500-700)
- 🦌 3:00 PM: Wildlife Safari in Betla National Park
- 🏰 5:00 PM: Visit Chero Fort and Museum

**Evening (6:00 PM - 10:00 PM)**
- 🚤 6:30 PM: Boating in Betla Lake
- 🌊 7:30 PM: Kechki Sangam (river confluence) visit
- 🍽️ 8:30 PM: Dinner at lodge with tribal cuisine
- 🎭 9:30 PM: Cultural program by local artists

### Day 3: Betla to Ranchi Return
**Morning (7:00 AM - 12:00 PM)**
- 🌅 7:00 AM: Early morning nature walk
- 🍳 8:00 AM: Breakfast at lodge
- 🦌 9:00 AM: Final wildlife safari (if missed any animals)
- 🛍️11:00 AM: Shopping for local handicrafts

**Afternoon & Departure (12:00 PM - 8:00 PM)**
- 🍽️ 12:00 PM: Lunch at lodge
- 🚗 1:00 PM: Depart for Ranchi (4-hour drive)
- ☕ 3:00 PM: Tea break at roadside dhaba
- 🏨 5:00 PM: Arrive Ranchi, freshen up at hotel
- 🍽️ 6:30 PM: Farewell dinner at local restaurant
- ✈️ 8:00 PM: Departure to airport/railway station

## 💰 Cost Breakdown (Per Person)
- **Accommodation**: ₹2,500 (2 nights)
- **Meals**: ₹2,000 (all meals)
- **Transportation**: ₹2,000 (car rental)
- **Activities**: ₹1,500 (safaris, trekking)
- **Miscellaneous**: ₹1,000
- **Total**: ₹9,000 - ₹12,000

## 🎒 What to Pack
- Comfortable trekking shoes
- Warm clothes (Netarhat gets cold)
- Camera with extra batteries
- Binoculars for wildlife
- First aid kit
- Sunscreen and hat`,

      '2': `# 🏭 Ranchi-Jamshedpur-Ghatshila Circuit Guide
## 📅 2-Day Industrial Heritage & Nature Tour

### Day 1: Ranchi to Jamshedpur Industrial Experience
**Morning (8:00 AM - 12:00 PM)**
- 🕗 8:00 AM: Departure from Ranchi
- 🚗 8:30 AM: Drive to Jamshedpur (2.5 hours)
- 🏨 11:00 AM: Check-in at Hotel Jamshedpur
- 🍳 11:30 AM: Welcome breakfast at hotel

**Afternoon (12:00 PM - 6:00 PM)**
- 🏭 12:30 PM: Tata Steel Plant guided tour
- 🍽️ 2:00 PM: Lunch at Tata Steel Guest House
- 🌳 3:30 PM: Jubilee Park - Beautiful gardens and zoo
- 🎢 4:30 PM: Jubilee Amusement Park rides
- 🚤 5:30 PM: Boating at Dimna Lake

**Evening (6:00 PM - 10:00 PM)**
- 🌅 6:30 PM: Sunset at Dimna Lake
- 🍽️ 8:00 PM: Dinner at local restaurant
- 🛍️ 9:00 PM: Shopping at Bistupur Market
- 💤 10:00 PM: Rest at hotel

### Day 2: Ghatshila Hills & Return to Ranchi
**Morning (7:00 AM - 1:00 PM)**
- 🍳 7:00 AM: Early breakfast
- 🚗 8:00 AM: Drive to Ghatshila (1 hour)
- ⛰️ 9:30 AM: Fuldungri Hill trekking
- 📸 11:00 AM: Photography at scenic viewpoints
- 🏞️ 12:00 PM: Visit Burudih Lake

**Afternoon & Return (1:00 PM - 8:00 PM)**
- 🍽️ 1:00 PM: Lunch at local dhaba
- 🚗 2:30 PM: Depart for Ranchi (3 hours)
- ☕ 4:00 PM: Tea break en route
- 🏨 5:30 PM: Arrive Ranchi
- 🍽️ 7:00 PM: Farewell dinner
- ✈️ 8:00 PM: Airport/Railway station drop

## 💰 Cost Breakdown (Per Person)
- **Accommodation**: ₹1,500 (1 night)
- **Meals**: ₹1,200
- **Transportation**: ₹1,800
- **Activities**: ₹800
- **Miscellaneous**: ₹700
- **Total**: ₹6,000 - ₹8,000`,

      '3': `# 🛕 Deoghar Spiritual Journey Guide
## 📅 3-Day Divine Experience

### Day 1: Arrival & Baidyanath Temple
**Morning (6:00 AM - 12:00 PM)**
- 🕕 6:00 AM: Arrival at Deoghar
- 🏨 7:00 AM: Check-in at Hotel Baidyanath
- 🍳 8:00 AM: Satvik breakfast
- 🛕 9:00 AM: Baba Baidyanath Temple darshan
- 🙏 10:30 AM: Participate in morning aarti

**Afternoon (12:00 PM - 6:00 PM)**
- 🍽️ 12:00 PM: Prasad lunch at temple
- 🏛️ 2:00 PM: Visit other temples in complex
- 🧘 3:30 PM: Meditation session
- 🛍️ 4:30 PM: Shopping for religious items
- 📿 5:30 PM: Evening prayers

**Evening (6:00 PM - 10:00 PM)**
- 🌅 6:30 PM: Sunset from temple premises
- 🍽️ 8:00 PM: Vegetarian dinner
- 🎵 9:00 PM: Bhajan and kirtan session
- 💤 10:00 PM: Rest

### Day 2: Trikuta Hills Trekking
**Early Morning (5:00 AM - 10:00 AM)**
- 🌅 5:00 AM: Early morning temple visit
- 🍳 6:30 AM: Light breakfast
- 🥾 7:00 AM: Trekking to Trikuta Hills
- 📸 9:00 AM: Photography at hilltop temple

**Morning to Evening (10:00 AM - 8:00 PM)**
- 🍽️ 10:00 AM: Packed lunch on hills
- 🧘 11:00 AM: Meditation in nature
- 🚗 1:00 PM: Visit Satsanga Ashram
- 📚 2:30 PM: Learn about Sri Sri Thakur Anukulchandra
- 🌳 4:00 PM: Ashram garden walk
- 🍽️ 6:00 PM: Ashram dinner
- 🎭 7:00 PM: Spiritual discourse

### Day 3: Nandan Pahar & Departure
**Morning (7:00 AM - 2:00 PM)**
- 🍳 7:00 AM: Breakfast at hotel
- 🚗 8:00 AM: Drive to Nandan Pahar
- ⛰️ 9:00 AM: Hill climbing and ropeway
- 🎢 10:30 AM: Amusement park activities
- 🦌 12:00 PM: Mini zoo visit
- 🍽️ 1:00 PM: Lunch at hilltop restaurant

**Afternoon & Departure (2:00 PM - 7:00 PM)**
- 🚗 2:30 PM: Visit Hathi Pahar
- 📸 3:30 PM: Final photography session
- 🛍️ 4:30 PM: Last-minute shopping
- 🍽️ 5:30 PM: Early dinner
- ✈️ 7:00 PM: Departure

## 💰 Cost Breakdown (Per Person)
- **Accommodation**: ₹2,000 (2 nights)
- **Meals**: ₹1,500
- **Transportation**: ₹1,800
- **Activities**: ₹1,200
- **Donations**: ₹500
- **Total**: ₹7,000 - ₹9,000`,

      '4': `# 🦌 Hazaribagh Wildlife Explorer Guide
## 📅 3-Day Nature & Wildlife Adventure

### Day 1: Hazaribagh Wildlife Sanctuary
**Morning (7:00 AM - 12:00 PM)**
- 🕖 7:00 AM: Arrival at Hazaribagh
- 🏨 8:00 AM: Check-in at Hotel Canary Hill
- 🍳 9:00 AM: Breakfast with local specialties
- 🦌 10:00 AM: First wildlife safari in sanctuary
- 📸 11:30 AM: Bird watching session

**Afternoon (12:00 PM - 6:00 PM)**
- 🍽️ 12:30 PM: Lunch at forest lodge
- 🌳 2:00 PM: Nature walk with guide
- ⛰️ 3:30 PM: Canary Hill viewpoint visit
- 🌅 5:00 PM: Sunset photography
- 🦅 5:30 PM: Evening bird watching

**Evening (6:00 PM - 10:00 PM)**
- 🍽️ 7:00 PM: Dinner at hotel
- 🔥 8:00 PM: Campfire with forest stories
- 🌟 9:00 PM: Star gazing session
- 💤 10:00 PM: Rest

### Day 2: Isko Village Cultural Experience
**Morning (6:00 AM - 12:00 PM)**
- 🌅 6:00 AM: Early morning safari
- 🍳 8:00 AM: Breakfast in the wild
- 🚗 9:00 AM: Drive to Isko Village
- 🏘️ 10:30 AM: Village tour and interaction
- 🛕 11:30 AM: Isko Temple visit

**Afternoon (12:00 PM - 6:00 PM)**
- 🍽️ 12:30 PM: Traditional village lunch
- 🎨 2:00 PM: Handicraft workshop
- 🥾 3:30 PM: Village trekking trails
- 🌾 4:30 PM: Agricultural activities participation
- 🐄 5:30 PM: Dairy farming experience

**Evening (6:00 PM - 10:00 PM)**
- 🍽️ 7:00 PM: Dinner with village family
- 🎭 8:00 PM: Folk dance performance
- 🎵 9:00 PM: Traditional music session
- 🏨 10:00 PM: Return to hotel

### Day 3: Rajarappa Temple & Departure
**Morning (7:00 AM - 1:00 PM)**
- 🍳 7:00 AM: Breakfast at hotel
- 🚗 8:00 AM: Drive to Rajarappa
- 🛕 9:30 AM: Rajarappa Temple visit
- 🌊 10:30 AM: River confluence viewing
- 📸 11:30 AM: Photography session
- 🍽️ 12:30 PM: Lunch at local restaurant

**Afternoon & Departure (1:00 PM - 6:00 PM)**
- 🛍️ 1:30 PM: Local market shopping
- 🚗 2:30 PM: Return journey begins
- ☕ 4:00 PM: Tea break en route
- ✈️ 6:00 PM: Departure

## 💰 Cost Breakdown (Per Person)
- **Accommodation**: ₹2,200 (2 nights)
- **Meals**: ₹1,800
- **Transportation**: ₹2,000
- **Safari & Activities**: ₹1,500
- **Village Experience**: ₹800
- **Total**: ₹8,300 - ₹10,000`,

      '5': `# 💧 Ranchi City & Waterfalls Guide
## 📅 2-Day Urban & Nature Combination

### Day 1: Ranchi City Exploration
**Morning (8:00 AM - 1:00 PM)**
- 🕗 8:00 AM: Arrival and hotel check-in
- 🍳 9:00 AM: Breakfast at Hotel Ranchi Ashok
- 🛕 10:00 AM: Pahari Mandir visit - City's highest point
- 📸 11:00 AM: Panoramic city photography
- 🛕 12:00 PM: Jagannath Temple spiritual visit

**Afternoon (1:00 PM - 6:00 PM)**
- 🍽️ 1:00 PM: Lunch at local restaurant
- 🏰 2:30 PM: Ratu Fort historical exploration
- 🎢 3:30 PM: Fun Castle amusement park
- 🏞️ 4:30 PM: Ranchi Lake boating
- 🌅 5:30 PM: Lake sunset viewing

**Evening (6:00 PM - 10:00 PM)**
- 🛍️ 6:30 PM: Main Road shopping
- 🍽️ 8:00 PM: Traditional Jharkhandi dinner
- 🎭 9:00 PM: Cultural program at hotel
- 💤 10:00 PM: Rest

### Day 2: Waterfall Adventure Day
**Early Morning (6:00 AM - 11:00 AM)**
- 🍳 6:00 AM: Early breakfast
- 🚗 7:00 AM: Drive to Hundru Falls (45 mins)
- 💧 8:00 AM: Hundru Falls exploration (98m height)
- 📸 9:00 AM: Photography session
- 🥾 10:00 AM: Trekking around falls

**Late Morning to Afternoon (11:00 AM - 5:00 PM)**
- 🚗 11:00 AM: Drive to Dassam Falls (1 hour)
- 💧 12:00 PM: Dassam Falls visit
- 🍽️ 1:00 PM: Picnic lunch by the falls
- 🚤 2:00 PM: Boating activities
- 🚗 3:00 PM: Drive to Jonha Falls
- 💧 4:00 PM: Jonha Falls final waterfall visit

**Evening & Departure (5:00 PM - 9:00 PM)**
- 📸 5:00 PM: Final photography session
- 🚗 6:00 PM: Return to Ranchi city
- 🍽️ 7:30 PM: Farewell dinner
- ✈️ 9:00 PM: Airport/Railway station departure

## 💰 Cost Breakdown (Per Person)
- **Accommodation**: ₹1,800 (1 night)
- **Meals**: ₹1,200
- **Transportation**: ₹1,500
- **Activities**: ₹800
- **Miscellaneous**: ₹700
- **Total**: ₹6,000 - ₹7,000

## 📸 Photography Tips
- Best light: Early morning (7-9 AM)
- Waterfall shots: Use tripod for long exposure
- Carry extra batteries (cold weather drains them)
- Waterproof camera bag recommended`
    };

    return itineraries[pkg.id as keyof typeof itineraries] || 'Detailed itinerary coming soon!';
  };

  const selectPackage = (pkg: MockPackage) => {
    setSelectedPackage(pkg);
    const detailedItinerary = generateDetailedItinerary(pkg);
    setGeneratedItinerary(detailedItinerary);
    setActiveTab('itinerary');
  };

  const generateCustomItinerary = async () => {
    if (preferences.customPlaces.length === 0) {
      alert('Please add at least one place to visit!');
      return;
    }

    setLoading(true);
    try {
      const systemPrompt = `You are an expert Jharkhand tourism guide. Create a detailed, day-by-day itinerary based on the user's preferences. Include:

1. **Detailed Daily Schedule**: Hour-by-hour activities with emojis
2. **Cost Breakdown**: Realistic pricing in Indian Rupees
3. **Accommodation**: Specific hotel recommendations
4. **Transportation**: Detailed travel information
5. **Activities**: Specific things to do at each location
6. **Local Tips**: Cultural insights and practical advice
7. **Emergency Contacts**: Important phone numbers
8. **Weather Considerations**: Best times and what to expect
9. **Backup Plans**: Alternative activities for different scenarios

Format the response in markdown with proper headings, emojis, and detailed information.`;

      const userPrompt = `Create a ${preferences.duration}-day Jharkhand itinerary for ${preferences.travelers} travelers with:

**Places to Visit**: ${preferences.customPlaces.join(', ')}
**Budget**: ${preferences.budget} (low: ₹3000-5000, medium: ₹5000-10000, high: ₹10000+ per person)
**Accommodation**: ${preferences.accommodation}
**Transport**: ${preferences.transport}
**Interests**: ${preferences.interests.join(', ')}
**Season**: ${preferences.season}

Make it comprehensive with exact timings, costs, and practical details.`;

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer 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`
        },
        body: JSON.stringify({
          model: 'llama-3.1-70b-versatile',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          max_tokens: 2000,
          temperature: 0.7,
          stream: false
        })
      });

      if (!response.ok) {
        throw new Error(`API call failed: ${response.status}`);
      }

      const data = await response.json();
      const itinerary = data.choices[0].message.content;
      setGeneratedItinerary(itinerary);
      setActiveTab('itinerary');
    } catch (error) {
      console.error('Error generating itinerary:', error);
      alert('Failed to generate itinerary. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const downloadGuide = () => {
    const completeGuide = `${generatedItinerary}

## 🚨 Emergency Contacts
- **Police**: 100
- **Medical Emergency**: 108
- **Tourist Helpline**: 1363
- **Jharkhand Tourism**: +91-651-2446-441

## 🎒 Essential Packing Checklist
### Must Have
- [ ] Valid ID proof
- [ ] Comfortable walking shoes
- [ ] Camera with extra batteries
- [ ] First aid kit
- [ ] Sunscreen and hat
- [ ] Water bottles
- [ ] Power bank

### Recommended
- [ ] Binoculars (for wildlife)
- [ ] Warm clothes (October-February)
- [ ] Rain gear (June-September)
- [ ] Insect repellent
- [ ] Flashlight
- [ ] Local language phrasebook

### Optional
- [ ] Trekking poles
- [ ] Waterproof bag
- [ ] Portable chair
- [ ] Snacks for travel

## 🌤️ Weather Guide
- **Best Time**: October to March (Pleasant weather)
- **Summer** (April-June): Hot, carry water
- **Monsoon** (July-September): Heavy rains, check road conditions
- **Winter** (December-February): Cold mornings, warm afternoons

## 🙏 Cultural Etiquette
- Remove shoes before entering temples
- Dress modestly at religious sites
- Ask permission before photographing locals
- Respect tribal customs and traditions
- Don't litter in natural areas

## 📱 Useful Apps
- Google Maps (offline maps)
- Google Translate (Hindi/Local languages)
- Weather apps
- Zomato (food recommendations)
- Ola/Uber (city transport)

---
*Generated by Jharkhand Tourism AI Guide*
*Have a wonderful journey! 🌟*`;

    const blob = new Blob([completeGuide], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jharkhand-travel-guide-${Date.now()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const shareGuide = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Jharkhand Travel Guide',
          text: 'Check out my personalized Jharkhand travel itinerary!',
          url: window.location.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(generatedItinerary);
      alert('Guide copied to clipboard!');
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800';
      case 'Challenging': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">AI-Powered Itinerary Planning</h1>
        <p className="text-gray-600 mb-6">Create your perfect Jharkhand adventure with our intelligent travel planner</p>
        
        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: 'preferences', label: 'Preferences', icon: Users },
            { id: 'packages', label: 'Mock Packages', icon: Package },
            { id: 'itinerary', label: 'Your Itinerary', icon: Calendar },
            { id: 'guide', label: 'Complete Guide', icon: Download }
          ].map(({ id, label, icon: Icon }) => (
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
            </button>
          ))}
        </div>
      </div>

      {/* Preferences Tab */}
      {activeTab === 'preferences' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Basic Preferences */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-green-600" />
                Trip Details
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration (days)</label>
                  <select
                    value={preferences.duration}
                    onChange={(e) => setPreferences(prev => ({ ...prev, duration: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="1">1 Day</option>
                    <option value="2">2 Days</option>
                    <option value="3">3 Days</option>
                    <option value="4">4 Days</option>
                    <option value="5">5 Days</option>
                    <option value="7">1 Week</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Travelers</label>
                  <select
                    value={preferences.travelers}
                    onChange={(e) => setPreferences(prev => ({ ...prev, travelers: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="1">Solo</option>
                    <option value="2">Couple</option>
                    <option value="3-4">Small Group</option>
                    <option value="5+">Large Group</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Budget</label>
                  <select
                    value={preferences.budget}
                    onChange={(e) => setPreferences(prev => ({ ...prev, budget: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="low">Budget (₹3K-5K)</option>
                    <option value="medium">Moderate (₹5K-10K)</option>
                    <option value="high">Luxury (₹10K+)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Season</label>
                  <select
                    value={preferences.season}
                    onChange={(e) => setPreferences(prev => ({ ...prev, season: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="winter">Winter (Oct-Mar)</option>
                    <option value="summer">Summer (Apr-Jun)</option>
                    <option value="monsoon">Monsoon (Jul-Sep)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Interests */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Star className="h-5 w-5 mr-2 text-yellow-500" />
                Your Interests
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={`
                      p-3 rounded-lg border-2 text-sm font-medium transition-all duration-200
                      ${preferences.interests.includes(interest)
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                      }
                    `}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Places */}
          <div className="space-y-6">
            {/* Custom Places Input */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-blue-600" />
                Places You Want to Visit
              </h3>
              
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newPlace}
                  onChange={(e) => setNewPlace(e.target.value)}
                  placeholder="Enter a place in Jharkhand..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  onKeyPress={(e) => e.key === 'Enter' && addCustomPlace()}
                />
                <button
                  onClick={addCustomPlace}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Selected Places */}
              {preferences.customPlaces.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">Selected Places:</h4>
                  <div className="flex flex-wrap gap-2">
                    {preferences.customPlaces.map((place) => (
                      <span
                        key={place}
                        className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                      >
                        {place}
                        <button
                          onClick={() => removeCustomPlace(place)}
                          className="ml-2 text-green-600 hover:text-green-800"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Popular Places */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Star className="h-5 w-5 mr-2 text-orange-500" />
                Popular Picks
              </h3>
              
              <div className="grid grid-cols-2 gap-2">
                {popularPlaces.map((place) => (
                  <button
                    key={place}
                    onClick={() => addPopularPlace(place)}
                    disabled={preferences.customPlaces.includes(place)}
                    className={`
                      p-2 text-left text-sm rounded-lg transition-colors
                      ${preferences.customPlaces.includes(place)
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : 'bg-orange-50 text-orange-700 hover:bg-orange-100'
                      }
                    `}
                  >
                    {place}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateCustomItinerary}
              disabled={loading || preferences.customPlaces.length === 0}
              className="w-full px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Generating Your Perfect Trip...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  Generate Custom Itinerary
                </div>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Mock Packages Tab */}
      {activeTab === 'packages' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockPackages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(pkg.difficulty)}`}>
                    {pkg.difficulty}
                  </span>
                  <span className="text-sm text-gray-500">{pkg.duration}</span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2">{pkg.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{pkg.route}</p>
                
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                    <MapPin className="h-4 w-4 mr-1 text-green-600" />
                    Places
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {pkg.places.map((place) => (
                      <span key={place} className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                        {place}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                    <Activity className="h-4 w-4 mr-1 text-blue-600" />
                    Highlights
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {pkg.highlights.map((highlight) => (
                      <span key={highlight} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2 text-orange-500" />
                    <span>{pkg.bestTime}</span>
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="h-4 w-4 mr-2 text-green-500" />
                    <span>{pkg.estimatedCost}</span>
                  </div>
                </div>

                <button
                  onClick={() => selectPackage(pkg)}
                  className="w-full px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white font-medium rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-200 flex items-center justify-center"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View Detailed Plan
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Itinerary Tab */}
      {activeTab === 'itinerary' && (
        <div className="bg-white rounded-xl shadow-md p-6">
          {generatedItinerary ? (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Your Travel Itinerary</h2>
                <div className="flex gap-2">
                  <button
                    onClick={shareGuide}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </button>
                  <button
                    onClick={downloadGuide}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </button>
                </div>
              </div>
              
              <div className="prose max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">
                  {generatedItinerary}
                </pre>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Itinerary Generated Yet</h3>
              <p className="text-gray-600 mb-6">Create your custom itinerary or select a mock package to get started</p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => setActiveTab('preferences')}
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Create Custom Plan
                </button>
                <button
                  onClick={() => setActiveTab('packages')}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Browse Packages
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Complete Guide Tab */}
      {activeTab === 'guide' && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Complete Travel Guide</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Emergency Contacts */}
            <div className="bg-red-50 rounded-lg p-4">
              <h3 className="font-semibold text-red-900 mb-3 flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Emergency Contacts
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Police:</span>
                  <span className="font-medium">100</span>
                </div>
                <div className="flex justify-between">
                  <span>Medical:</span>
                  <span className="font-medium">108</span>
                </div>
                <div className="flex justify-between">
                  <span>Tourist Helpline:</span>
                  <span className="font-medium">1363</span>
                </div>
                <div className="flex justify-between">
                  <span>Jharkhand Tourism:</span>
                  <span className="font-medium">+91-651-2446-441</span>
                </div>
              </div>
            </div>

            {/* Weather Guide */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-3 flex items-center">
                <Sun className="h-5 w-5 mr-2" />
                Weather Guide
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center">
                  <Sun className="h-4 w-4 mr-2 text-orange-500" />
                  <div>
                    <div className="font-medium">Best Time</div>
                    <div className="text-gray-600">Oct-Mar (Pleasant)</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <CloudRain className="h-4 w-4 mr-2 text-blue-500" />
                  <div>
                    <div className="font-medium">Monsoon</div>
                    <div className="text-gray-600">Jul-Sep (Heavy rains)</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Snowflake className="h-4 w-4 mr-2 text-blue-300" />
                  <div>
                    <div className="font-medium">Winter</div>
                    <div className="text-gray-600">Dec-Feb (Cold mornings)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Cultural Tips */}
            <div className="bg-green-50 rounded-lg p-4">
              <h3 className="font-semibold text-green-900 mb-3 flex items-center">
                <Info className="h-5 w-5 mr-2" />
                Cultural Etiquette
              </h3>
              <div className="space-y-2 text-sm text-green-800">
                <div className="flex items-start">
                  <CheckCircle className="h-3 w-3 mr-2 mt-1 text-green-600" />
                  <span>Remove shoes at temples</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-3 w-3 mr-2 mt-1 text-green-600" />
                  <span>Dress modestly at religious sites</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-3 w-3 mr-2 mt-1 text-green-600" />
                  <span>Ask permission before photographing locals</span>
                </div>
                <div className="flex items-start">
                  <CheckCircle className="h-3 w-3 mr-2 mt-1 text-green-600" />
                  <span>Respect tribal customs</span>
                </div>
              </div>
            </div>
          </div>

          {/* Packing Checklist */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Packing Checklist</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-red-50 rounded-lg p-4">
                <h4 className="font-semibold text-red-900 mb-3">Essential Items</h4>
                <div className="space-y-2">
                  {[
                    'Valid ID proof',
                    'Comfortable walking shoes',
                    'Camera with extra batteries',
                    'First aid kit',
                    'Sunscreen and hat',
                    'Water bottles',
                    'Power bank'
                  ].map((item) => (
                    <label key={item} className="flex items-center text-sm">
                      <input type="checkbox" className="mr-2 text-red-600" />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-yellow-50 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-900 mb-3">Recommended</h4>
                <div className="space-y-2">
                  {[
                    'Binoculars (for wildlife)',
                    'Warm clothes (Oct-Feb)',
                    'Rain gear (Jun-Sep)',
                    'Insect repellent',
                    'Flashlight',
                    'Local language phrasebook'
                  ].map((item) => (
                    <label key={item} className="flex items-center text-sm">
                      <input type="checkbox" className="mr-2 text-yellow-600" />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <h4 className="font-semibold text-green-900 mb-3">Optional</h4>
                <div className="space-y-2">
                  {[
                    'Trekking poles',
                    'Waterproof bag',
                    'Portable chair',
                    'Snacks for travel',
                    'Portable speaker',
                    'Travel pillow'
                  ].map((item) => (
                    <label key={item} className="flex items-center text-sm">
                      <input type="checkbox" className="mr-2 text-green-600" />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Download Complete Guide */}
          <div className="mt-8 text-center">
            <button
              onClick={downloadGuide}
              className="px-8 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white font-semibold rounded-xl hover:from-green-700 hover:to-blue-700 transition-all duration-200 shadow-lg flex items-center mx-auto"
            >
              <Download className="h-5 w-5 mr-2" />
              Download Complete Travel Guide
            </button>
          </div>
        </div>
      )}
    </div>
  );
}