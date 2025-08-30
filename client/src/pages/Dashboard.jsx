import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Navbar from "../components/Navbar";

const pgData = [
  {
    id: 1,
    name: "Student Haven PG",
    location: "Near Delhi University",
    rent: 8000,
    distance: "0.5 km",
    gender: "Boys",
    ac: true,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
    ]
  },
  {
    id: 2,
    name: "Comfort Zone Hostel",
    location: "Near Jamia Millia",
    rent: 12000,
    distance: "1.2 km",
    gender: "Girls",
    ac: true,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
    ]
  },
  {
    id: 3,
    name: "Green Valley PG",
    location: "Near JNU",
    rent: 6500,
    distance: "0.8 km",
    gender: "Boys",
    ac: false,
    rating: 4.0,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop"
    ]
  },
  {
    id: 4,
    name: "Premium Student Living",
    location: "Near IIT Delhi",
    rent: 15000,
    distance: "1.5 km",
    gender: "Girls",
    ac: true,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
    ]
  }
];

export default function Dashboard() {
  const nav = useNavigate();
  const { user } = useAuth();
  const [filters, setFilters] = useState({
    rent: "",
    distance: "",
    gender: "",
    ac: ""
  });
  const [selectedPG, setSelectedPG] = useState(null);

  const filteredPGs = pgData.filter(pg => {
    if (filters.rent && pg.rent > parseInt(filters.rent)) return false;
    if (filters.distance && parseFloat(pg.distance) > parseFloat(filters.distance)) return false;
    if (filters.gender && pg.gender !== filters.gender) return false;
    if (filters.ac && pg.ac !== (filters.ac === "true")) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Banner */}
      <div className="relative h-96 bg-gradient-to-r from-blue-600 to-purple-700 overflow-hidden animate-fade-in">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&h=400&fit=crop')] bg-cover bg-center opacity-30"></div>
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
          <div>
            <h1 className="text-5xl font-bold mb-4 animate-slide-down">
              Find Your Perfect PG
            </h1>
            <p className="text-xl mb-6 animate-slide-down" style={{animationDelay: '0.2s'}}>
              Discover comfortable accommodations near your college
            </p>
            <button
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors hover:scale-105 transform animate-slide-down"
              style={{animationDelay: '0.4s'}}
            >
              Start Searching
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Welcome back, {user?.user.name.split(" ")[0]}!
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We're here to help you find the perfect accommodation that fits your budget and lifestyle.
          </p>
        </div>

        {/* About Section */}
        <section className="mb-16 animate-slide-up">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">About PG Finder</h3>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-gray-600 mb-4">
                  FindMyPg is your trusted partner in finding the perfect paying guest accommodation. 
                  We understand the challenges that first-year students face when moving to a new city 
                  for their education.
                </p>
                <p className="text-gray-600">
                  Our platform connects you with verified, safe, and comfortable accommodations 
                  that are conveniently located near your college or university. We prioritize 
                  your safety, comfort, and budget requirements.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-800 mb-3">Why Choose Us?</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>✓ Verified accommodations</li>
                  <li>✓ Safe and secure locations</li>
                  <li>✓ Transparent pricing</li>
                  <li>✓ 24/7 support</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-16 animate-slide-up" style={{animationDelay: '0.2s'}}>
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">How We Help First-Year Students</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: "🏠",
                title: "Easy Search",
                description: "Find accommodations based on location, budget, and preferences"
              },
              {
                icon: "🔒",
                title: "Verified Listings",
                description: "All PGs are personally verified for safety and quality"
              },
              {
                icon: "💰",
                title: "Budget Friendly",
                description: "Options for every budget with transparent pricing"
              },
              {
                icon: "📍",
                title: "Prime Locations",
                description: "Accommodations near major colleges and universities"
              },
              {
                icon: "🍽️",
                title: "Food Options",
                description: "Choose between food included or self-cooking options"
              },
              {
                icon: "❄️",
                title: "Comfort Features",
                description: "AC/Non-AC options with modern amenities"
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg text-center hover:transform hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{animationDelay: `${0.4 + index * 0.1}s`}}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="font-semibold text-gray-800 mb-2">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PG Recommendations */}
        <section className="mb-16 animate-slide-up" style={{animationDelay: '0.4s'}}>
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">PG Recommendations</h3>
          
          {/* Filters */}
          <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
            <h4 className="font-semibold text-gray-800 mb-4">Filter Options</h4>
            <div className="grid md:grid-cols-4 gap-4">
              <select
                value={filters.rent}
                onChange={(e) => setFilters({...filters, rent: e.target.value})}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Max Rent</option>
                <option value="6000">₹6,000</option>
                <option value="8000">₹8,000</option>
                <option value="12000">₹12,000</option>
                <option value="15000">₹15,000</option>
              </select>
              
              <select
                value={filters.distance}
                onChange={(e) => setFilters({...filters, distance: e.target.value})}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Max Distance</option>
                <option value="0.5">0.5 km</option>
                <option value="1.0">1.0 km</option>
                <option value="1.5">1.5 km</option>
                <option value="2.0">2.0 km</option>
              </select>
              
              <select
                value={filters.gender}
                onChange={(e) => setFilters({...filters, gender: e.target.value})}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">PG Type</option>
                <option value="Boys">Boys PG</option>
                <option value="Girls">Girls PG</option>
              </select>
              
              <select
                value={filters.ac}
                onChange={(e) => setFilters({...filters, ac: e.target.value})}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">AC</option>
                <option value="true">AC Available</option>
                <option value="false">Non-AC</option>
              </select>
            </div>
          </div>

          {/* PG Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPGs.map((pg, index) => (
              <div
                key={pg.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 animate-fade-in"
                style={{animationDelay: `${0.6 + index * 0.1}s`}}
              >
                <div className="relative h-48">
                  <img 
                    src={pg.image} 
                    alt={pg.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full text-sm font-semibold text-gray-800">
                    ⭐ {pg.rating}
                  </div>
                </div>
                
                <div className="p-6">
                  <h4 className="font-semibold text-gray-800 mb-2">{pg.name}</h4>
                  <p className="text-gray-600 text-sm mb-3">📍 {pg.location}</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
                    <div>💰 ₹{pg.rent.toLocaleString()}</div>
                    <div>📏 {pg.distance}</div>
                    <div>🚻 {pg.gender} PG</div>
                    <div>{pg.ac ? '❄️ AC' : '🌡️ Non-AC'}</div>
                  </div>
                  
                  <button
                    onClick={() => setSelectedPG(pg)}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-2 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 transform"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* PG Details Modal */}
      {selectedPG && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-fade-in"
          onClick={() => setSelectedPG(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-2xl font-bold text-gray-800">{selectedPG.name}</h3>
                <button
                  onClick={() => setSelectedPG(null)}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              
              {/* Image Gallery */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                {selectedPG.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${selectedPG.name} ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                ))}
              </div>
              
              {/* Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Location & Details</h4>
                  <div className="space-y-2 text-gray-600">
                    <p>📍 <strong>Location:</strong> {selectedPG.location}</p>
                    <p>💰 <strong>Rent:</strong> ₹{selectedPG.rent.toLocaleString()}/month</p>
                    <p>📏 <strong>Distance:</strong> {selectedPG.distance} from college</p>
                    <p>🍽️ <strong>Food:</strong> {selectedPG.food}</p>
                    <p>{selectedPG.ac ? '❄️' : '🌡️'} <strong>AC:</strong> {selectedPG.ac ? 'Available' : 'Not Available'}</p>
                    <p>⭐ <strong>Rating:</strong> {selectedPG.rating}/5</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Amenities</h4>
                  <ul className="space-y-2 text-gray-600">
                    <li>✓ 24/7 Security</li>
                    <li>✓ Wi-Fi Available</li>
                    <li>✓ Laundry Service</li>
                    <li>✓ Housekeeping</li>
                    <li>✓ Parking Space</li>
                    <li>✓ CCTV Surveillance</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 flex gap-4">
                <button
                  className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 transform"
                >
                  Contact Owner
                </button>
                <button
                  className="flex-1 border border-blue-500 text-blue-500 py-3 rounded-lg font-medium hover:bg-blue-50 transition-all duration-300 hover:scale-105 transform"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
