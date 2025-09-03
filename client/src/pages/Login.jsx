import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import TextInput from "../components/TextInput";
import PasswordInput from "../components/PasswordInput";
import { toast } from "react-toastify";
import { useAuth } from "../contexts/AuthContext";

export default function Login() {
  const nav = useNavigate();
  const { login, setRememberedEmail, getRememberedEmail } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otp, setOtp] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [userPhone, setUserPhone] = useState("");

  useEffect(() => {
    setEmail(getRememberedEmail());
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Handle remember email functionality
      if (remember) {
        setRememberedEmail(email);
      } else {
        setRememberedEmail(null);
      }

      // Always post email and password to backend
      const response = await fetch("http://localhost:8000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
        credentials: "include"
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Login failed");
      }

      const userData = await response.json();
      login(userData);
      toast.success("Login successful!");
      nav("/dashboard");
    } catch (err) {
      const errorMessage = err.message || "An error occurred during login";
      setError(errorMessage);
      toast.error(errorMessage);

      // If phone not verified, show OTP form
      if (errorMessage.includes("Phone not verified")) {
        // Get user phone - assuming we can get it from a separate call or store it
        // For now, we'll need to ask user to enter phone
        setShowOtp(true);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md animate-fade-in">
        {/* Logo and Header */}
        <div className="text-center mb-8 animate-slide-down">
          <div className="inline-block mb-4 animate-bounce">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg hover:scale-105 transition-transform duration-300">
              <span className="text-2xl text-white font-bold">PG</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-gray-300">Sign in to your account</p>
        </div>

        {/* Form */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 animate-slide-up">
          {!showOtp ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="animate-fade-in-delay-1">
                <TextInput
                  label="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="animate-fade-in-delay-2">
                <PasswordInput
                  label="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm animate-fade-in-delay-3">
                  {error}
                </div>
              )}

              {/* Remember Me + Forgot */}
              <div className="flex items-center justify-between text-sm animate-fade-in-delay-4">
                <label className="flex gap-2 items-center text-gray-300">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="accent-blue-500 rounded"
                  />
                  Remember me
                </label>
                <Link
                  to="/forgot-password"
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-600
                           hover:from-blue-600 hover:to-purple-700 transition-all duration-300
                           shadow-lg hover:shadow-xl text-white hover:scale-105 transform animate-fade-in-delay-4
                           ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Signing In...' : 'Sign In'}
              </button>

              {/* Sign Up link */}
              <p className="text-sm text-center text-gray-300 animate-fade-in-delay-5">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
                >
                  Sign Up
                </Link>
              </p>
            </form>
          ) : (
            <form onSubmit={async (e) => {
              e.preventDefault();
              setOtpLoading(true);
              setError("");

              try {
                const response = await fetch("http://localhost:8000/api/auth/verify-otp", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    phone: userPhone,
                    otp
                  }),
                  credentials: "include"
                });

                if (!response.ok) {
                  const errorData = await response.json();
                  throw new Error(errorData.message || "OTP verification failed");
                }

                const data = await response.json();
                login(data);
                toast.success("Phone verified and login successful!");
                nav("/dashboard");
              } catch (err) {
                setError(err.message || "An error occurred during OTP verification");
                toast.error(err.message || "An error occurred during OTP verification");
              } finally {
                setOtpLoading(false);
              }
            }} className="space-y-6">
              <div className="animate-fade-in-delay-1">
                <TextInput
                  label="Phone Number"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  placeholder="+1234567890"
                  required
                />
              </div>

              <div className="animate-fade-in-delay-2">
                <TextInput
                  label="OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  required
                />
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm animate-fade-in-delay-3">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={otpLoading}
                className={`w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-600
                           hover:from-blue-600 hover:to-purple-700 transition-all duration-300
                           shadow-lg hover:shadow-xl text-white hover:scale-105 transform animate-fade-in-delay-3
                           ${otpLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {otpLoading ? 'Verifying...' : 'Verify & Login'}
              </button>

              <p className="text-sm text-center text-gray-300 animate-fade-in-delay-4">
                <button
                  type="button"
                  onClick={() => setShowOtp(false)}
                  className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
                >
                  Back to Login
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
