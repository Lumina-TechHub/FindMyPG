
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { Loader2, MapPin, Users, Snowflake, Thermometer, Wifi, Coffee, ShieldCheck, Dumbbell, Car, Droplet, BookOpen, Phone, Star, IndianRupee, Ruler, Building2 } from "lucide-react";

export default function FindPG() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    location: "",
    rent: "",
    distance: "",
    type: "",
    ac: "",
    amenities: []
  });
  const [selectedPG, setSelectedPG] = useState(null);
  const [viewMode, setViewMode] = useState("grid"); // grid or list

  useEffect(() => {
    const fetchPGs = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:8000/api/pgs");
        if (!response.ok) throw new Error("Failed to fetch PG data");
        const pgList = await response.json();
        console.log(pgList);
        setData(pgList);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPGs();
  }, []);

  const filteredPGs = data.filter(pg => {
    if (filters.location && !pg.location?.toLowerCase().includes(filters.location.toLowerCase())) return false;
    if (filters.rent && pg.rent > parseInt(filters.rent)) return false;
    if (filters.distance && pg.distance > parseFloat(filters.distance)) return false;
    if (filters.type && pg.type !== filters.type) return false;
    if (filters.ac) {
      const hasAC = pg.amenities?.includes("AC");
      if (filters.ac === "true" && !hasAC) return false;
      if (filters.ac === "false" && hasAC) return false;
    }
    if (filters.amenities.length > 0) {
      const hasAllAmenities = filters.amenities.every(amenity =>
        pg.amenities?.includes(amenity)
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        Error: {error}
      </div>
    );
  }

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
              <label className=" text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <MapPin size={16} />
                <span>Location</span>
              </label>
              <input
                type="text"
                placeholder="Enter location or college name"
                value={filters.location}
                onChange={(e) => setFilters({...filters, location: e.target.value})}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className=" text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <IndianRupee size={16} />
                <span>Max Rent</span>
              </label>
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
              <label className=" text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Ruler size={16} />
                <span>Max Distance (km)</span>
              </label>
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
              <label className=" text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Users size={16} />
                <span>PG Type</span>
              </label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({...filters, type: e.target.value})}
                className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Any</option>
                <option value="Boys">Boys PG</option>
                <option value="Girls">Girls PG</option>
                <option value="Co-ed">Co-ed PG</option>
              </select>
            </div>

            <div>
              <label className=" text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Snowflake size={16} />
                <span>AC</span>
              </label>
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
              <label className=" text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Coffee size={16} />
                <span>View Mode</span>
              </label>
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
            <label className=" text-sm font-medium text-gray-700 mb-3">Amenities</label>
            <div className="flex flex-wrap gap-3">
              {["WiFi", "AC", "Food", "Security", "Gym", "Parking", "Laundry", "Study Room"].map((amenity) => (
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
                type: "",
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
                  key={pg._id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-300 animate-fade-in"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="relative h-48">
                    <img 
                      src={pg.image || "https://via.placeholder.com/400x300?text=No+Image"} 
                      alt={pg.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full text-sm font-semibold text-gray-800 flex items-center">
                      <Star size={14} className="mr-1" />
                      {pg.rating?.toFixed(1) || "N/A"}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h4 className="font-semibold text-gray-800 mb-2">{pg.name}</h4>
                    <p className="text-gray-600 text-sm mb-3 flex items-center">
                      <MapPin size={14} className="mr-1" />
                      {pg.location || "Location not specified"}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <IndianRupee size={14} className="mr-1" />
                        {pg.rent?.toLocaleString() || "N/A"}
                      </div>
                      <div className="flex items-center">
                        <Ruler size={14} className="mr-1" />
                        {pg.distance ? `${pg.distance} km` : "N/A"}
                      </div>
                      <div className="flex items-center">
                        <Users size={14} className="mr-1" />
                        {pg.type || "N/A"} PG
                      </div>
                      <div className="flex items-center">
                        {pg.amenities?.includes("AC") ? (
                          <>
                            <Snowflake size={14} className="mr-1" />
                            AC
                          </>
                        ) : (
                          <>
                            <Thermometer size={14} className="mr-1" />
                            Non-AC
                          </>
                        )}
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 mb-2 flex items-center">
                      <Phone size={14} className="mr-1" />
                      Owner: {pg.ownerContact || "N/A"}
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {pg.amenities?.slice(0, 3).map((facility) => (
                        <span key={facility} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                          {facility}
                        </span>
                      ))}
                      {pg.amenities?.length > 3 && (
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
                  key={pg._id}
                  className="bg-white rounded-xl shadow-lg p-6 hover:transform hover:scale-105 transition-all duration-300 animate-fade-in"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="flex gap-6">
                    <img 
                      src={pg.image || "https://via.placeholder.com/400x300?text=No+Image"} 
                      alt={pg.name}
                      className="w-32 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-800">{pg.name}</h4>
                        <div className="bg-white px-2 py-1 rounded-full text-sm font-semibold text-gray-800 border flex items-center">
                          <Star size={14} className="mr-1" />
                          {pg.rating?.toFixed(1) || "N/A"}
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm mb-3 flex items-center">
                        <MapPin size={14} className="mr-1" />
                        {pg.location || "Location not specified"}
                      </p>
                      
                      <div className="grid grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center">
                          <IndianRupee size={14} className="mr-1" />
                          ₹{pg.rent?.toLocaleString() || "N/A"}
                        </div>
                        <div className="flex items-center">
                          <Ruler size={14} className="mr-1" />
                          {pg.distance ? `${pg.distance} km` : "N/A"}
                        </div>
                        <div className="flex items-center">
                          <Users size={14} className="mr-1" />
                          {pg.type || "N/A"} PG
                        </div>
                        <div className="flex items-center">
                          {pg.amenities?.includes("AC") ? (
                            <>
                              <Snowflake size={14} className="mr-1" />
                              AC
                            </>
                          ) : (
                            <>
                              <Thermometer size={14} className="mr-1" />
                              Non-AC
                            </>
                          )}
                        </div>
                      </div>
                      <div className="text-sm text-gray-600 flex items-center">
                        <Phone size={14} className="mr-1" />
                        Owner: {pg.ownerContact || "N/A"}
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-4">
                        {pg.amenities?.map((facility) => (
                          <span key={facility} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                            {facility}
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
                {selectedPG.images?.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${selectedPG.name} ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                )) || (
                  <div className="col-span-3 flex items-center justify-center h-32 bg-gray-100 rounded-lg">
                    <Building2 size={32} className="text-gray-400" />
                  </div>
                )}
              </div>
              
              {/* Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Location & Details</h4>
                  <div className="space-y-2 text-gray-600">
                    <p className="flex items-center">
                      <MapPin size={16} className="mr-2" />
                      <strong>Location:</strong> {selectedPG.location || "Not specified"}
                    </p>
                    <p className="flex items-center">
                      <IndianRupee size={16} className="mr-2" />
                      <strong>Rent:</strong> ₹{selectedPG.rent?.toLocaleString() || "N/A"}/month
                    </p>
                    <p className="flex items-center">
                      <Ruler size={16} className="mr-2" />
                      <strong>Distance:</strong> {selectedPG.distance ? `${selectedPG.distance} km` : "N/A"} from college
                    </p>
                    <p className="flex items-center">
                      <Users size={16} className="mr-2" />
                      <strong>PG Type:</strong> {selectedPG.type || "N/A"}
                    </p>
                    <p className="flex items-center">
                      {selectedPG.amenities?.includes("AC") ? (
                        <Snowflake size={16} className="mr-2" />
                      ) : (
                        <Thermometer size={16} className="mr-2" />
                      )}
                      <strong>AC:</strong> {selectedPG.amenities?.includes("AC") ? 'Available' : 'Not Available'}
                    </p>
                    <p className="flex items-center">
                      <Star size={16} className="mr-2" />
                      <strong>Rating:</strong> {selectedPG.rating?.toFixed(1) || "N/A"}/5
                    </p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Amenities</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedPG.amenities?.length!=0 && selectedPG.amenities.map((facility) => (
                      <div key={facility} className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-gray-600">{facility}</span>
                      </div>
                    )) || (
                      <div className="col-span-2 text-gray-500">No amenities listed</div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="font-semibold text-gray-800 mb-3">Food</h4>
                <p className="text-gray-600">{selectedPG.foodDetails || "Food details not specified"}</p>
              </div>
              
              <div className="mt-6">
                <h4 className="font-semibold text-gray-800 mb-3">Owner Contact</h4>
                <div className="flex gap-3 items-center">
                  <input
                    type="tel"
                    value={selectedPG.ownerContact || ""}
                    readOnly
                    className="flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                  />
                  <button
                    onClick={() => {
                      if (selectedPG.ownerContact) {
                        window.open(`tel:${selectedPG.ownerContact}`);
                      }
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center"
                  >
                    <Phone size={16} className="mr-2" />
                    Call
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
