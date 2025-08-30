import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

// Mock data for PG accommodations (same as FindPG.js)
const pgData = [
  {
    id: 1,
    name: "Aaradhya Girls PG",
    location:"AL-264, Sector 2, Kolkata-700091",
    rent: [8000,9000],
    distance: "1.3 km from TMSL",
    gender: "Girls",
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

// Mock comments and reviews data
const mockComments = [
  {
    id: 1,
    userName: "Rahul Kumar",
    rating: 5,
    comment: "Great place to stay! Clean rooms and friendly staff. Food is also good.",
    date: "2024-01-15",
    helpful: 12
  },
  {
    id: 2,
    userName: "Priya Sharma",
    rating: 4,
    comment: "Good location and reasonable rent. The amenities are as described.",
    date: "2024-01-10",
    helpful: 8
  },
  {
    id: 3,
    userName: "Amit Singh",
    rating: 3,
    comment: "Decent place but could be cleaner. Staff is helpful though.",
    date: "2024-01-05",
    helpful: 5
  }
];

export default function PGDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [comments, setComments] = useState(mockComments);
  const [showCommentForm, setShowCommentForm] = useState(false);

  const pg = pgData.find(p => p.id === parseInt(id));

  if (!pg) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">PG Not Found</h2>
            <button
              onClick={() => navigate('/find-pg')}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
            >
              Back to Search
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmitComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        userName: "Anonymous User",
        rating: newRating,
        comment: newComment,
        date: new Date().toISOString().split('T')[0],
        helpful: 0
      };
      setComments([comment, ...comments]);
      setNewComment("");
      setNewRating(5);
      setShowCommentForm(false);
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"}>
        ★
      </span>
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section with Main Image */}
      <div className="relative h-96 bg-gray-900">
        <img
          src={pg.images[activeImage]}
          alt={pg.name}
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-2">{pg.name}</h1>
            <p className="text-xl mb-2">📍 {pg.location}</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                {renderStars(pg.rating)}
                <span className="text-lg font-semibold">{pg.rating}/5</span>
              </div>
              <span className="text-2xl font-bold">₹{pg.rent.toLocaleString()}/month</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => navigate('/find-pg')}
          className="absolute top-6 left-6 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
        >
          ← Back to Search
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Photo Gallery</h2>
              <div className="grid grid-cols-3 gap-4 mb-4">
                {pg.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${pg.name} ${index + 1}`}
                    className={`w-full h-32 object-cover rounded-lg cursor-pointer transition-all ${
                      activeImage === index ? 'ring-4 ring-blue-500' : 'hover:opacity-80'
                    }`}
                    onClick={() => setActiveImage(index)}
                  />
                ))}
              </div>
            </div>

            {/* Details Section */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Details</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">Basic Information</h3>
                  <div className="space-y-3 text-gray-600">
                    <p>📍 <strong>Location:</strong> {pg.location}</p>
                    <p>💰 <strong>Rent:</strong> ₹{pg.rent.toLocaleString()}/month</p>
                    <p>📏 <strong>Distance:</strong> {pg.distance} from college</p>
                    <p>🚻 <strong>PG Type:</strong> {pg.gender}</p>
                    <p>{pg.ac ? '❄️' : '🌡️'} <strong>AC:</strong> {pg.ac ? 'Available' : 'Not Available'}</p>
                    <p>⭐ <strong>Rating:</strong> {pg.rating}/5</p>
                    <p>📞 <strong>Owner Contact:</strong> {pg.ownerContact}</p>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">Amenities</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {pg.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center space-x-2">
                        <span className="text-green-500">✓</span>
                        <span className="text-gray-600">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <h3 className="font-semibold text-gray-800 mb-3">Description</h3>
                <p className="text-gray-600">{pg.description}</p>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Reviews & Comments</h2>
                <button
                  onClick={() => setShowCommentForm(!showCommentForm)}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  {showCommentForm ? 'Cancel' : 'Add Review'}
                </button>
              </div>

              {/* Add Review Form */}
              {showCommentForm && (
                <div className="bg-gray-50 rounded-lg p-6 mb-6">
                  <h3 className="font-semibold text-gray-800 mb-4">Write a Review</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => setNewRating(star)}
                            className={`text-2xl ${star <= newRating ? 'text-yellow-400' : 'text-gray-300'}`}
                          >
                            ★
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows="4"
                        placeholder="Share your experience..."
                      />
                    </div>
                    <button
                      onClick={handleSubmitComment}
                      className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                    >
                      Submit Review
                    </button>
                  </div>
                </div>
              )}

              {/* Comments List */}
              <div className="space-y-6">
                {comments.map((comment) => (
                  <div key={comment.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-800">{comment.userName}</h4>
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {renderStars(comment.rating)}
                          </div>
                          <span className="text-sm text-gray-500">{comment.date}</span>
                        </div>
                      </div>
                      <button className="text-sm text-gray-500 hover:text-blue-500">
                        👍 Helpful ({comment.helpful})
                      </button>
                    </div>
                    <p className="text-gray-600">{comment.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Contact Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6 sticky top-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📞</span>
                  <div>
                    <p className="font-semibold text-gray-800">Owner Contact</p>
                    <p className="text-gray-600">{pg.ownerContact}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="font-semibold text-gray-800">Location</p>
                    <p className="text-gray-600">{pg.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💰</span>
                  <div>
                    <p className="font-semibold text-gray-800">Monthly Rent</p>
                    <p className="text-gray-600">₹{pg.rent.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Overall Rating</span>
                  <span className="font-semibold">{pg.rating}/5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Reviews</span>
                  <span className="font-semibold">{comments.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Distance</span>
                  <span className="font-semibold">{pg.distance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">PG Type</span>
                  <span className="font-semibold">{pg.gender}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
