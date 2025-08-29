import { useState } from "react";
import Navbar from "../components/Navbar";

// Mock data for PG accommodations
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
    ownerContact: "9876543210",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
    ],
    amenities: ["Wi-Fi", "Laundry", "Food", "Security", "Parking"],
    description: "A comfortable and safe accommodation perfect for students."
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
    ownerContact: "9123456780",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
    ],
    amenities: ["Wi-Fi", "AC", "Food", "Security", "Gym"],
    description: "Premium accommodation with modern amenities and facilities."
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
    ownerContact: "9812345670",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop"
    ],
    amenities: ["Wi-Fi", "Food", "Security", "Garden"],
    description: "Eco-friendly accommodation with a peaceful environment."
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
    ownerContact: "9000012345",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
    ],
    amenities: ["Wi-Fi", "AC", "Food", "Security", "Gym", "Study Room"],
    description: "Luxury accommodation with premium facilities and services."
  },
  {
    id: 5,
    name: "Budget Friendly PG",
    location: "Near DU North Campus",
    rent: 5000,
    distance: "0.3 km",
    gender: "Boys",
    ac: false,
    rating: 3.8,
    ownerContact: "9090909090",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop"
    ],
    amenities: ["Wi-Fi", "Security", "Basic Amenities"],
    description: "Affordable accommodation for budget-conscious students."
  },
  {
    id: 6,
    name: "Modern Student Hub",
    location: "Near DTU",
    rent: 11000,
    distance: "1.0 km",
    gender: "Girls",
    ac: true,
    rating: 4.3,
    ownerContact: "8080808080",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"
    ],
    amenities: ["Wi-Fi", "AC", "Food", "Security", "Recreation Room"],
    description: "Modern accommodation with contemporary design and facilities."
  }
];

export default function FindPG() {
  const [data, setData] = useState(pgData);
  const [filters, setFilters] = useState({
    location: "",
    rent: "",
    distance: "",
    gender: "",
    ac: "",
    amenities: []
  });
  const [selectedPG, setSelectedPG] = useState(null);
  const [viewMode, setViewMode] = useState("grid"); // grid or list

  const filteredPGs = data.filter(pg => {
    if (filters.location && !pg.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.rent && pg.rent > parseInt(filters.rent)) return false;
    if (filters.distance && parseFloat(pg.distance) > parseFloat(filters.distance)) return false;
    if (filters.gender && pg.gender !== filters.gender) return false;
    if (filters.ac && pg.ac !== (filters.ac === "true")) return false;
    if (filters.amenities.length > 0) {
      const hasAllAmenities = filters.amenities.every(amenity => 
        pg.amenities.includes(amenity)
      );
      if (!hasAllAmenities) return false;
    }
    return true;
  });

  const handleAmenityChange = (amenity) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-to-r from-blue-600 to-purple-700 overflow-hidden animate-fade-in">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4">
          <div>
            <h1 className="text-4xl font-bold mb-4 animate-slide-down">
              Find Your Perfect PG
            </h1>
            <p className="text-xl animate-slide-down" style={{animationDelay: '0.2s'}}>
              Discover comfortable accommodations near your college
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 animate-slide-up">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Search & Filters</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                placeholder="Enter location or college name"
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Rent</label>
              <select
                value={filters.rent}
                onChange={(e) => setFilters({...filters, rent: e.target.value})}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Any Price</option>
                <option value="5000">₹5,000</option>
                <option value="8000">₹8,000</option>
                <option value="12000">₹12,000</option>
                <option value="15000">₹15,000</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Distance</label>
              <select
                value={filters.distance}
                onChange={(e) => setFilters({...filters, distance: e.target.value})}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Any Distance</option>
                <option value="0.5">0.5 km</option>
                <option value="1.0">1.0 km</option>
                <option value="1.5">1.5 km</option>
                <option value="2.0">2.0 km</option>
                <option value=" ">more than 2.0 km</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">PG Type</label>
              <select
                value={filters.gender}
                onChange={(e) => setFilters({...filters, gender: e.target.value})}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Any</option>
                <option value="Boys">Boys PG</option>
                <option value="Girls">Girls PG</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">AC</label>
              <select
                value={filters.ac}
                onChange={(e) => setFilters({...filters, ac: e.target.value})}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Any</option>
                <option value="true">AC Available</option>
                <option value="false">Non-AC</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">View Mode</label>
              <div className="flex space-x-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`px-4 py-2 rounded-lg border transition-colors ${
                    viewMode === "grid" 
                      ? "bg-blue-500 text-white border-blue-500" 
                      : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  Grid
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`px-4 py-2 rounded-lg border transition-colors ${
                    viewMode === "list" 
                      ? "bg-blue-500 text-white border-blue-500" 
                      : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  List
                </button>
              </div>
            </div>
          </div>

          {/* Amenities Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Amenities</label>
            <div className="flex flex-wrap gap-3">
              {["Wi-Fi", "AC", "Food", "Security", "Gym", "Parking", "Laundry", "Study Room"].map((amenity) => (
                <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.amenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                    className="rounded border-gray-300 text-blue-500 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{amenity}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-gray-800">
              {filteredPGs.length} accommodations found
            </h3>
            <button
              onClick={() => setFilters({
                location: "",
                rent: "",
                distance: "",
                gender: "",
                ac: "",
                amenities: []
              })}
              className="text-blue-500 hover:text-blue-600 text-sm font-medium"
            >
              Clear all filters
            </button>
          </div>

          {/* PG Cards */}
          {viewMode === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPGs.map((pg, index) => (
                <div
                  key={pg.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 animate-fade-in"
                  style={{animationDelay: `${index * 0.1}s`}}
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
                    <div className="text-sm text-gray-600 mb-2">📞 Owner: {pg.ownerContact}</div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {pg.amenities.slice(0, 3).map((amenity) => (
                        <span key={amenity} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          {amenity}
                        </span>
                      ))}
                      {pg.amenities.length > 3 && (
                        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                          +{pg.amenities.length - 3} more
                        </span>
                      )}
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
          ) : (
            <div className="space-y-4">
              {filteredPGs.map((pg, index) => (
                <div
                  key={pg.id}
                  className="bg-white rounded-xl shadow-lg p-6 hover:transform hover:scale-105 transition-all duration-300 animate-fade-in"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="flex gap-6">
                    <img 
                      src={pg.image} 
                      alt={pg.name}
                      className="w-32 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-800">{pg.name}</h4>
                        <div className="bg-white px-2 py-1 rounded-full text-sm font-semibold text-gray-800 border">
                          ⭐ {pg.rating}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">📍 {pg.location}</p>
                      
                      <div className="grid grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                        <div>💰 ₹{pg.rent.toLocaleString()}</div>
                        <div>📏 {pg.distance}</div>
                        <div>🚻 {pg.gender} PG</div>
                        <div>{pg.ac ? '❄️ AC' : '🌡️ Non-AC'}</div>
                      </div>
                      <div className="text-sm text-gray-600">📞 Owner: {pg.ownerContact}</div>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {pg.amenities.map((amenity) => (
                          <span key={amenity} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                            {amenity}
                          </span>
                        ))}
                      </div>
                      
                      <button
                        onClick={() => setSelectedPG(pg)}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 hover:scale-105 transform"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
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
                    <p>🚻 <strong>PG Type:</strong> {selectedPG.gender}</p>
                    <p>{selectedPG.ac ? '❄️' : '🌡️'} <strong>AC:</strong> {selectedPG.ac ? 'Available' : 'Not Available'}</p>
                    <p>⭐ <strong>Rating:</strong> {selectedPG.rating}/5</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Amenities</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedPG.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-gray-600">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="font-semibold text-gray-800 mb-3">Description</h4>
                <p className="text-gray-600">{selectedPG.description}</p>
              </div>
              
              <div className="mt-6">
                <h4 className="font-semibold text-gray-800 mb-3">Owner Contact</h4>
                <div className="flex gap-3 items-center">
                  <input
                    type="tel"
                    value={selectedPG.ownerContact}
                    onChange={(e) => {
                      const newContact = e.target.value;
                      setSelectedPG({...selectedPG, ownerContact: newContact});
                    }}
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={() => {
                      setData(prev => prev.map(item => item.id === selectedPG.id ? {...item, ownerContact: selectedPG.ownerContact} : item));
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Update
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
