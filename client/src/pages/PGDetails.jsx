import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../contexts/AuthContext";
import { Loader2, MapPin, Users, Snowflake, Thermometer, Wifi, Coffee, ShieldCheck, Dumbbell, Car, Droplet, BookOpen, Phone, Star, IndianRupee, Ruler, Building2 } from "lucide-react";
import { toast } from "react-toastify";

export default function PGDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pg, setPg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [newRating, setNewRating] = useState(5);
  const [comments, setComments] = useState([]);
  const [showCommentForm, setShowCommentForm] = useState(false);

  const { user } = useAuth();

  useEffect(() => {
    const fetchPGDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:8000/api/pgs/${id}`);
        if (!response.ok) throw new Error("Failed to fetch PG details");
        const pgData = await response.json();
        setPg(pgData);
        // Fetch reviews separately
        const reviewsResponse = await fetch(`http://localhost:8000/api/pgs/${id}/reviews`);
        if (reviewsResponse.ok) {
          const reviewsData = await reviewsResponse.json();
          setComments(reviewsData);
        } else {
          setComments([]);
        }
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      fetchPGDetails();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <Loader2 className="animate-spin" size={48} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Error: {error}</h2>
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

  // const { user } = useAuth();

  const handleSubmitComment = async () => {
    if (!user) {
      alert("Please login to add a review.");
      return;
    }
    if (newComment.trim()) {
      try {
        const response = await fetch(`http://localhost:8000/api/pgs/${id}/review`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify({
            comment: newComment,
            stars: newRating
          })
        });
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to add review");
        }
        const updatedPg = await response.json();
        setPg(updatedPg);
        // Fetch reviews again to update comments state
        const reviewsResponse = await fetch(`http://localhost:8000/api/pgs/${id}/reviews`);
        if (reviewsResponse.ok) {
          const reviewsData = await reviewsResponse.json();
          setComments(reviewsData);
          toast.success("Thank you for your review!");
        } else {
          setComments([]);
        }
        setNewComment("");
        setNewRating(5);
        setShowCommentForm(false);
      } catch (error) {
        alert(error.message);
      }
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
          src={pg.images && pg.images.length > 0 ? pg.images[activeImage] : pg.image || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop"}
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
                {pg.images && pg.images.length > 0 ? (
                  pg.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`${pg.name} ${index + 1}`}
                      className={`w-full h-32 object-cover rounded-lg cursor-pointer transition-all ${
                        activeImage === index ? 'ring-4 ring-blue-500' : 'hover:opacity-80'
                      }`}
                      onClick={() => setActiveImage(index)}
                    />
                  ))
                ) : (
                  <img
                    src={pg.image || "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop"}
                    alt={pg.name}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                )}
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
                    <p>🚻 <strong>PG Type:</strong> {pg.type}</p>
                    <p>{pg.amenities?.includes('AC') ? '❄️' : '🌡️'} <strong>AC:</strong> {pg.amenities?.includes('AC') ? 'Available' : 'Not Available'}</p>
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
                {comments.map((comment, index) => (
                  <div key={comment._id || index} className="border-b border-gray-200 pb-6 last:border-b-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-800">{comment.user?.name || "Anonymous User"}</h4>
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {renderStars(comment.stars)}
                          </div>
                          <span className="text-sm text-gray-500">{comment.createdAt ? new Date(comment.createdAt).toLocaleDateString() : new Date().toISOString().split('T')[0]}</span>
                        </div>
                      </div>
                      <button className="text-sm text-gray-500 hover:text-blue-500">
                        👍 Helpful ({comment.likes || 0})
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
                  <span className="font-semibold">{pg.type}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
