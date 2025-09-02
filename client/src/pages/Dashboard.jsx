import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Navbar from "../components/Navbar";

const pgData = [
  {
    id: 1,
    name: "Aaradhya Girls PG",
    location:"AL-264, Sector 2, Kolkata-700091",
    rent: [8000,9000],
    distance: "1.3 km",
    gender: "Girls",
    ac: true,
    rating: 4.5,
    ownerContact: "9876543210",
    image: "https://res.cloudinary.com/dbprq7a4w/image/upload/v1756837081/aradhya-girls-paying-guest-kolkata-hostels-for-women-e9i09xy9n0_u7vyqj.avif",
    images: [
      "https://res.cloudinary.com/dbprq7a4w/image/upload/v1756837081/aradhya-girls-paying-guest-kolkata-hostels-for-women-9lghebp529_oo6sqy.avif",
      "https://res.cloudinary.com/dbprq7a4w/image/upload/v1756837081/aradhya-girls-paying-guest-kolkata-hostels-for-women-e9i09xy9n0_u7vyqj.avif"
    ],
    amenities: ["Wi-Fi", "Laundry", "Food", "Security", "Parking"],
    description: "A comfortable and safe accommodation perfect for students."
  },
  {
    id: 2,
    "name": "Branded PG",
    "gender": "Boys",
    "location": "MB 71, near HOTEL WELCOME INN, Sector V",
    "rent":"7500",
    "distance":" 2.7 km",
    ac: false,
    "rating": 3.8,
    "ownerContact": "+91 82403 71519",
    "image": "https://res.cloudinary.com/dbprq7a4w/image/upload/v1756837651/unnamed_sdgjon.webp",
    "images": [
      "https://res.cloudinary.com/dbprq7a4w/image/upload/v1756837651/unnamed_1_cetlxc.webp"
    ],
    "description": "Affordable and convenient PG for boys"
  },
  {
    id: 3,
    "name": "GpPg Girls Pg",
    "gender": "Girls",
    "location": "BL 401, BL Block, Sector II, Bidhannagar, Kolkata",
    "rent": 7500,
    "distance": "1.8 km",
    ac: true,
    "rating": 3.3,
    "ownerContact": "+91 98041 24974",
    "image": "https://firebasestorage.googleapis.com/v0/b/myperfectpg-f6a53.appspot.com/o/images%2F1736413838744_1000237652.jpg?alt=media&token=d5248b0e-ba38-4956-99b0-0aa3d9b43103",
    "images": [
      "https://firebasestorage.googleapis.com/v0/b/myperfectpg-f6a53.appspot.com/o/images%2F1736413838744_1000237652.jpg?alt=media&token=d5248b0e-ba38-4956-99b0-0aa3d9b43103",
      "https://firebasestorage.googleapis.com/v0/b/myperfectpg-f6a53.appspot.com/o/images%2F1736413920060_1000205465.jpg?alt=media&token=6d6468a1-5acd-47a6-bc0b-76dab8f2ee1a"
    ],
    "description": "all modern facilities"
  },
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
              onClick={() => nav("/find-pg")}
              style={{animationDelay: '0.4s'} 
              }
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
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">About FindMyPG</h3>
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
                <option value=" ">more than 2.0 km</option>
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
                    onClick={() => nav(`/pg/${pg.id}`)}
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


    </div>
  );
}
