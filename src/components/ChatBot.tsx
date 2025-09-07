import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatBotProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function ChatBot({ isOpen, onToggle }: ChatBotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "🙏 Namaste! I'm your Jharkhand Tourism AI assistant powered by advanced AI. I can help you with:\n\n✨ Personalized travel recommendations\n🗺️ Detailed itinerary planning\n🏛️ Information about temples, waterfalls, and culture\n🍽️ Local cuisine and dining suggestions\n🎯 Adventure activities and experiences\n\nHow can I make your Jharkhand journey unforgettable?",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const systemPrompt = `You are an expert Jharkhand Tourism AI assistant with deep knowledge of the state. You provide detailed, helpful, and engaging responses about:

DESTINATIONS & ATTRACTIONS:
- Waterfalls: Hundru Falls, Dassam Falls, Jonha Falls, Panchghagh Falls, Hirni Falls
- Temples: Jagannath Temple (Ranchi), Baidyanath Temple (Deoghar), Pahari Mandir
- Mountains & Hills: Parasnath Hills, Netarhat, Dalma Hills, Tagore Hill
- National Parks: Betla National Park, Hazaribagh National Park, Dalma Wildlife Sanctuary
- Cultural Sites: Tribal villages, Ranchi, Jamshedpur, Dhanbad

TRAVEL PLANNING:
- Best time to visit (October-March)
- Transportation options
- Accommodation recommendations
- Local guides and tour operators
- Safety tips and precautions

CULTURE & EXPERIENCES:
- Tribal heritage and festivals (Sarhul, Karma, Sohrai)
- Traditional crafts and handicrafts
- Local cuisine (Dhuska, Rugra, Handia, tribal delicacies)
- Adventure activities (trekking, wildlife safaris, rock climbing)

PRACTICAL INFORMATION:
- Weather conditions
- Local customs and etiquette
- Photography guidelines
- Shopping recommendations
- Emergency contacts

Always provide:
1. Detailed, accurate information
2. Practical tips and suggestions
3. Cultural context when relevant
4. Safety considerations
5. Alternative options and backup plans
6. Enthusiastic and friendly tone

Format responses with emojis, bullet points, and clear sections for better readability.`;

      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: 'llama-3.1-70b-versatile',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: inputText }
          ],
          max_tokens: 1000,
          temperature: 0.7,
          stream: false
        })
      });

      if (!response.ok) {
        throw new Error(`Groq API error: ${response.status}`);
      }

      const data = await response.json();
      
      if (!data.choices || !data.choices[0] || !data.choices[0].message) {
        throw new Error('Invalid Groq API response format');
      }

      const botText = data.choices[0].message.content;

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botText,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error generating response:', error);
      
      // Provide helpful fallback responses
      const fallbackResponses = [
        "🏞️ **Popular Jharkhand Destinations:**\n\n🌊 **Waterfalls:** Hundru Falls (98m), Dassam Falls, Jonha Falls\n🏛️ **Temples:** Baidyanath Temple (Deoghar), Jagannath Temple (Ranchi)\n⛰️ **Hills:** Parasnath Hills, Netarhat (Queen of Chotanagpur)\n🦌 **Wildlife:** Betla National Park, Hazaribagh National Park\n\n**Best Time:** October-March\n**Getting There:** Ranchi Airport, railway connections\n\nWould you like detailed information about any specific destination?",
        
        "🍽️ **Jharkhand Cuisine & Culture:**\n\n🥘 **Must-Try Foods:**\n• Dhuska (rice pancakes)\n• Rugra (mushroom curry)\n• Handia (rice beer)\n• Tribal honey and forest produce\n\n🎭 **Cultural Experiences:**\n• Sarhul Festival (spring celebration)\n• Tribal village visits\n• Traditional handicraft workshops\n• Folk dance performances\n\n📸 **Photography Tips:** Early morning light is perfect for waterfalls and temples!",
        
        "🗺️ **3-Day Jharkhand Itinerary:**\n\n**Day 1 - Ranchi:**\n• Morning: Jagannath Temple\n• Afternoon: Hundru Falls\n• Evening: Local market exploration\n\n**Day 2 - Nature & Wildlife:**\n• Morning: Betla National Park safari\n• Afternoon: Netarhat sunset point\n• Evening: Tribal village visit\n\n**Day 3 - Spiritual & Adventure:**\n• Morning: Parasnath Hills trek\n• Afternoon: Dassam Falls\n• Evening: Cultural program\n\n**Backup Plans:** Indoor activities during monsoon, alternative routes for road closures.",
        
        "🏨 **Accommodation & Travel Tips:**\n\n🏨 **Stay Options:**\n• Ranchi: Hotel Capitol Hill, Radisson Blu\n• Netarhat: Forest Rest Houses\n• Betla: Jungle lodges\n\n🚗 **Transportation:**\n• Rent a car with driver (recommended)\n• Local buses for budget travel\n• Train connections to major cities\n\n⚠️ **Safety Tips:**\n• Carry water and snacks\n• Inform someone about your itinerary\n• Respect tribal customs\n• Best to travel in groups"
      ];
      
      // Enhanced fallback responses based on common questions
      const getContextualResponse = (userInput: string) => {
        const input = userInput.toLowerCase();
        
        // When to visit questions
        if (input.includes('when') || input.includes('time') || input.includes('weather') || input.includes('season')) {
          return `🌤️ **Best Time to Visit Jharkhand:**\n\n🍂 **October to March (BEST)**\n• Pleasant weather (15-25°C)\n• Clear skies for sightseeing\n• Perfect for waterfalls and trekking\n• Festivals: Sarhul (March), Karma (August-September)\n\n☀️ **April to June (Summer)**\n• Hot weather (25-40°C)\n• Good for hill stations like Netarhat\n• Avoid midday activities\n• Early morning/evening sightseeing\n\n🌧️ **July to September (Monsoon)**\n• Heavy rainfall\n• Waterfalls at full flow (spectacular!)\n• Lush green landscapes\n• Road conditions may be challenging\n\n❄️ **December to February (Winter)**\n• Cool and pleasant (10-20°C)\n• Perfect for wildlife safaris\n• Clear mountain views\n• Carry warm clothes for Netarhat`;
        }
        
        // What to visit questions
        if (input.includes('what') || input.includes('places') || input.includes('visit') || input.includes('see')) {
          return `🏞️ **Top Places to Visit in Jharkhand:**\n\n💧 **Waterfalls (Must Visit!)**\n• **Hundru Falls** - 98m high, 45km from Ranchi\n• **Dassam Falls** - Multi-tiered, great for picnics\n• **Jonha Falls** - Hidden gem, crystal clear water\n• **Panchghagh Falls** - Five-tiered spectacular fall\n\n🛕 **Temples & Spiritual Sites**\n• **Baidyanath Temple, Deoghar** - One of 12 Jyotirlingas\n• **Jagannath Temple, Ranchi** - Replica of Puri temple\n• **Pahari Mandir** - Hilltop temple with city views\n\n⛰️ **Hills & Nature**\n• **Parasnath Hills** - Highest peak in Jharkhand\n• **Netarhat** - "Queen of Chotanagpur"\n• **Betla National Park** - Tigers, elephants, wildlife\n• **Hazaribagh Wildlife Sanctuary** - Bird watching paradise\n\n🏭 **Unique Experiences**\n• **Jamshedpur** - Planned industrial city, Tata Steel\n• **Tribal Villages** - Authentic cultural experiences\n• **Rock Garden, Ranchi** - Artistic rock formations`;
        }
        
        // Food and culture questions
        if (input.includes('food') || input.includes('eat') || input.includes('culture') || input.includes('festival')) {
          return `🍽️ **Jharkhand Food & Culture Guide:**\n\n🥘 **Traditional Tribal Cuisine**\n• **Dhuska** - Deep-fried rice pancakes with curry\n• **Rugra** - Wild mushroom curry (monsoon special)\n• **Handia** - Traditional rice beer\n• **Pittha** - Steamed rice cakes with jaggery\n• **Bamboo Shoot Curry** - Tribal delicacy\n• **Mahua** - Flower-based alcoholic drink\n\n🎭 **Festivals & Culture**\n• **Sarhul** (March) - Spring festival, worship of nature\n• **Karma** (August) - Harvest festival with folk dances\n• **Sohrai** (November) - Cattle worship festival\n• **Tusu** (December) - Folk songs and dances\n\n🎨 **Handicrafts & Shopping**\n• **Dokra Art** - Metal casting technique\n• **Bamboo Crafts** - Baskets, furniture, decorative items\n• **Tribal Jewelry** - Silver ornaments, beadwork\n• **Handwoven Textiles** - Traditional patterns\n\n📍 **Where to Experience:**\n• Tribal villages around Ranchi\n• Local markets in Jamshedpur\n• Cultural centers in Deoghar`;
        }
        
        // How to reach questions
        if (input.includes('how') || input.includes('reach') || input.includes('transport') || input.includes('travel')) {
          return `🚗 **How to Reach Jharkhand:**\n\n✈️ **By Air**\n• **Ranchi Airport (IXR)** - Main airport\n• Direct flights from Delhi, Mumbai, Kolkata, Bangalore\n• 30+ daily flights from major cities\n• Airport to city: 7km, taxi/bus available\n\n🚂 **By Train**\n• **Ranchi Railway Station** - Well connected\n• **Jamshedpur Station** - Major junction\n• **Deoghar Station** - For spiritual tourism\n• Trains from Delhi, Mumbai, Kolkata, Chennai\n\n🚌 **By Road**\n• **NH-33** connects to Kolkata (350km)\n• **NH-23** connects to Patna (250km)\n• State buses, private buses available\n• Self-drive: Good road conditions\n\n🚗 **Local Transportation**\n• **Rent a car with driver** (₹2000-3000/day)\n• **Auto-rickshaws** for city travel\n• **Local buses** for budget travel\n• **Ola/Uber** available in major cities\n\n💡 **Pro Tips:**\n• Book trains in advance (high demand)\n• Hire local guides for tribal areas\n• Keep emergency contacts handy`;
        }
        
        // Budget and cost questions
        if (input.includes('cost') || input.includes('budget') || input.includes('price') || input.includes('money')) {
          return `💰 **Jharkhand Travel Budget Guide:**\n\n🏨 **Accommodation (Per Night)**\n• **Budget Hotels:** ₹800-1500\n• **Mid-range Hotels:** ₹2000-4000\n• **Luxury Hotels:** ₹5000-10000\n• **Forest Rest Houses:** ₹1000-2000\n• **Homestays:** ₹1200-2500\n\n🍽️ **Food Costs (Per Person)**\n• **Street Food:** ₹50-150 per meal\n• **Local Restaurants:** ₹200-400 per meal\n• **Hotel Restaurants:** ₹500-800 per meal\n• **Tribal Village Food:** ₹150-300 per meal\n\n🚗 **Transportation**\n• **Car Rental:** ₹2000-3000 per day\n• **Auto-rickshaw:** ₹10-15 per km\n• **Local Bus:** ₹20-50 per journey\n• **Train (Ranchi-Deoghar):** ₹150-500\n\n🎯 **Activity Costs**\n• **Betla Safari:** ₹200-500 per person\n• **Temple Entry:** Usually free (donations welcome)\n• **Waterfall Entry:** ₹20-50 per person\n• **Guide Services:** ₹500-1000 per day\n\n📊 **Total Budget Estimates (3 Days)**\n• **Budget Trip:** ₹4000-6000 per person\n• **Mid-range Trip:** ₹8000-12000 per person\n• **Luxury Trip:** ₹15000-25000 per person`;
        }
        
        // Safety and tips questions
        if (input.includes('safe') || input.includes('tip') || input.includes('advice') || input.includes('precaution')) {
          return `🛡️ **Jharkhand Travel Safety & Tips:**\n\n⚠️ **Safety Precautions**\n• **Travel in groups** especially in remote areas\n• **Inform someone** about your itinerary\n• **Carry emergency contacts** and first aid\n• **Respect tribal customs** and ask before photographing\n• **Avoid isolated areas** after sunset\n• **Keep valuables secure** in hotels\n\n🎒 **Essential Items to Carry**\n• **Water bottles** (stay hydrated)\n• **Comfortable trekking shoes**\n• **Insect repellent** (especially in forests)\n• **Sunscreen and hat**\n• **Power bank** for phone charging\n• **Basic medicines** and first aid kit\n\n📱 **Emergency Contacts**\n• **Police:** 100\n• **Medical Emergency:** 108\n• **Tourist Helpline:** 1363\n• **Jharkhand Tourism:** +91-651-2446-441\n\n🌿 **Eco-Tourism Tips**\n• **Don't litter** in natural areas\n• **Respect wildlife** - maintain distance\n• **Use eco-friendly products**\n• **Support local communities**\n• **Follow forest department guidelines**\n\n💡 **Pro Travel Tips**\n• **Book accommodations in advance** (peak season)\n• **Learn basic Hindi phrases**\n• **Carry cash** (ATMs limited in remote areas)\n• **Download offline maps**\n• **Check weather before trekking**`;
        }
        
        // Specific place details
        if (input.includes('hundru') || input.includes('waterfall')) {
          return `💧 **Hundru Falls - Complete Guide:**\n\n📍 **Location & Access**\n• **Distance:** 45km from Ranchi city\n• **Height:** 98 meters (320 feet)\n• **Best Route:** Ranchi → Purulia Road → Hundru\n• **Travel Time:** 1.5 hours by car\n\n⏰ **Best Time to Visit**\n• **Peak Flow:** July to October (monsoon)\n• **Best Weather:** October to March\n• **Ideal Time:** Early morning (7-10 AM)\n• **Avoid:** Midday sun (11 AM - 3 PM)\n\n🎯 **Things to Do**\n• **Photography:** Multiple viewpoints available\n• **Trekking:** Rocky terrain around falls\n• **Picnicking:** Designated areas with facilities\n• **Swimming:** Possible in lower pools (be careful)\n\n💰 **Costs & Facilities**\n• **Entry Fee:** ₹20 per person\n• **Parking:** ₹50 for cars\n• **Food Stalls:** ₹100-200 per meal\n• **Guide Services:** ₹300-500 (optional)\n\n⚠️ **Safety Tips**\n• **Slippery rocks** during monsoon\n• **Strong currents** - avoid swimming in main fall\n• **Carry water** and snacks\n• **Wear good grip shoes**\n\n🏨 **Nearby Accommodation**\n• **Ranchi Hotels:** 45km away\n• **Forest Rest House:** 10km from falls\n• **Day Trip:** Most visitors prefer this option`;
        }
        
        if (input.includes('betla') || input.includes('wildlife') || input.includes('safari')) {
          return `🦌 **Betla National Park - Wildlife Guide:**\n\n📍 **Park Information**\n• **Location:** Latehar district, 150km from Ranchi\n• **Area:** 979 sq km\n• **Established:** 1986\n• **Best Known For:** Tigers, elephants, wildlife diversity\n\n🐅 **Wildlife Spotting**\n• **Tigers:** 15-20 tigers (best chance: early morning)\n• **Elephants:** Large herds, especially near water bodies\n• **Leopards:** Elusive, mostly nocturnal\n• **Sloth Bears:** Common in rocky areas\n• **Deer Species:** Chital, Sambhar, Barking deer\n• **Birds:** 200+ species including peacocks\n\n🚙 **Safari Options**\n• **Morning Safari:** 6:00 AM - 10:00 AM (₹400)\n• **Evening Safari:** 2:30 PM - 6:00 PM (₹400)\n• **Full Day:** ₹800 (includes lunch)\n• **Elephant Safari:** ₹600 (special experience)\n\n🏰 **Additional Attractions**\n• **Chero Fort:** Historical ruins inside park\n• **Museum:** Wildlife and tribal culture exhibits\n• **Kechki Sangam:** River confluence point\n• **Betla Lake:** Boating and bird watching\n\n🏨 **Accommodation**\n• **Forest Rest House:** ₹1500-2500 per night\n• **Jungle Lodge:** ₹3000-5000 per night\n• **Camping:** ₹800-1200 per person\n\n📅 **Best Time**\n• **Wildlife Viewing:** November to April\n• **Bird Watching:** October to March\n• **Avoid:** Heavy monsoon (July-August)`;
        }
        
        if (input.includes('deoghar') || input.includes('temple') || input.includes('baidyanath')) {
          return `🛕 **Deoghar - Spiritual Capital Guide:**\n\n🏛️ **Baba Baidyanath Temple**\n• **Significance:** One of 12 Jyotirlingas of Lord Shiva\n• **History:** Ancient temple, mentioned in Puranas\n• **Architecture:** Traditional Nagara style\n• **Daily Visitors:** 50,000+ devotees\n• **Special Days:** Shravan month (July-August)\n\n⏰ **Temple Timings**\n• **Summer:** 4:00 AM - 9:00 PM\n• **Winter:** 5:00 AM - 9:00 PM\n• **Aarti Times:** 5:30 AM, 12:00 PM, 7:00 PM\n• **Best Time:** Early morning (less crowded)\n\n🎯 **Other Attractions**\n• **Trikuta Hills:** Trekking and panoramic views\n• **Nandan Pahar:** Amusement park and ropeway\n• **Satsanga Ashram:** Spiritual learning center\n• **Hathi Pahar:** Elephant-shaped hill\n\n🚗 **How to Reach**\n• **Deoghar Airport:** 10km from temple\n• **Railway Station:** 7km from temple\n• **From Ranchi:** 250km, 5-hour drive\n• **From Kolkata:** 350km, 7-hour drive\n\n🏨 **Accommodation**\n• **Dharamshala:** ₹200-500 per night\n• **Budget Hotels:** ₹800-1500 per night\n• **Mid-range:** ₹2000-4000 per night\n• **Temple Guest House:** ₹600-1200 per night\n\n🍽️ **Food Options**\n• **Temple Prasad:** Free meals available\n• **Vegetarian Restaurants:** ₹150-300 per meal\n• **Street Food:** ₹50-150 per meal\n• **Note:** Only vegetarian food in temple area`;
        }
        
        // Default fallback
        return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      };
      
      const contextualResponse = getContextualResponse(inputText);
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: contextualResponse,
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center z-50 animate-pulse"
      >
        <div className="relative">
          <MessageCircle className="h-7 w-7" />
          <Sparkles className="h-4 w-4 absolute -top-1 -right-1 text-yellow-300" />
        </div>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[32rem] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-50 animate-in slide-in-from-bottom-4 duration-300">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-t-2xl">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Bot className="h-6 w-6" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          <div>
            <h3 className="font-bold text-sm">Jharkhand AI Guide</h3>
            <p className="text-xs text-green-100">Powered by Advanced AI</p>
          </div>
        </div>
        <button
          onClick={onToggle}
          className="text-green-100 hover:text-white transition-colors p-1 rounded-full hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm shadow-md ${
                message.isUser
                  ? 'bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-br-md'
                  : 'bg-white text-gray-800 rounded-bl-md border border-gray-100'
              }`}
            >
              <div className="flex items-start space-x-2">
                {!message.isUser && (
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                      <Bot className="h-3 w-3 text-white" />
                    </div>
                  </div>
                )}
                <div className="flex-1">
                  <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>
                  <p className={`text-xs mt-2 ${message.isUser ? 'text-green-100' : 'text-gray-400'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                {message.isUser && (
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                      <User className="h-3 w-3 text-white" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 rounded-2xl rounded-bl-md px-4 py-3 text-sm shadow-md border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Bot className="h-3 w-3 text-white" />
                </div>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <span className="text-xs text-gray-500">AI thinking...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about destinations, culture, food..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm bg-white shadow-sm"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isLoading}
            className="px-4 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl hover:from-green-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          Powered by Groq AI • Ask me anything about Jharkhand!
        </p>
      </div>
    </div>
  );
}