import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TextInput from "../components/TextInput";
import PasswordInput from "../components/PasswordInput";
import { toast } from "react-toastify";
import { useAuth } from "../contexts/AuthContext";

export default function SignUp() {
  const nav = useNavigate();
  const { login, setRememberedEmail } = useAuth();
  const [form, setForm] = useState({ name:"", email: "", password: "", confirm: "", phone: "" });
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [remember, setRemember] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [userData, setUserData] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      // Handle remember email functionality
      if (remember) {
        setRememberedEmail(form.email);
      } else {
        setRememberedEmail(null);
      }

      // Call backend signup endpoint
      const response = await fetch("http://localhost:8000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          phone: form.phone
        }),
        credentials: "include"
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Signup failed");
      }

      const data = await response.json();
      setUserData(data.user);
      setShowOtp(true);
      toast.success("Account created! Please verify your phone number.");
    } catch (err) {
      setError(err.message || "An error occurred during signup");
      toast.error(err.message || "An error occurred during signup");
    } finally {
      setLoading(false);
    }
  }

  async function handleOtpSubmit(e) {
    e.preventDefault();
    setOtpLoading(true);
    setError("");

    try {
      const response = await fetch("http://localhost:8000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: userData.phone,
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
      toast.success("Phone verified successfully!");
      nav("/dashboard");
    } catch (err) {
      setError(err.message || "An error occurred during OTP verification");
      toast.error(err.message || "An error occurred during OTP verification");
    } finally {
      setOtpLoading(false);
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
          <h1 className="text-3xl font-bold text-white mb-2">
            {showOtp ? "Verify Phone" : "Create Account"}
          </h1>
          <p className="text-gray-300">
            {showOtp ? "Enter the OTP sent to your phone" : "Join us to find your perfect accommodation"}
          </p>
        </div>

        {/* Form */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20 animate-slide-up">
          {!showOtp ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-500/20 p-3 rounded-lg border border-red-500/30 text-red-200 text-sm animate-shake">
                  {error}
                </div>
              )}

              <div className="animate-fade-in-delay-1">
                <TextInput
                  label="Full Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="animate-fade-in-delay-2">
                <TextInput
                  label="Email Address"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="animate-fade-in-delay-3">
                <TextInput
                  label="Phone Number"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1234567890"
                  required
                />
              </div>

              <div className="animate-fade-in-delay-4">
                <PasswordInput
                  label="Password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="animate-fade-in-delay-5">
                <PasswordInput
                  label="Confirm Password"
                  name="confirm"
                  value={form.confirm}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Remember Me */}
              <div className="flex items-center text-sm animate-fade-in-delay-6">
                <label className="flex gap-2 items-center text-gray-300">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="accent-blue-500 rounded"
                  />
                  Remember my email
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-600
                           hover:from-blue-600 hover:to-purple-700 transition-all duration-300
                           shadow-lg hover:shadow-xl text-white hover:scale-105 transform animate-fade-in-delay-7
                           ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>

              <p className="text-sm text-center text-gray-300 animate-fade-in-delay-7">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
                >
                  Sign In
                </Link>
              </p>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-500/20 p-3 rounded-lg border border-red-500/30 text-red-200 text-sm animate-shake">
                  {error}
                </div>
              )}

              <div className="animate-fade-in-delay-1">
                <TextInput
                  label="OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={otpLoading}
                className={`w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-600
                           hover:from-blue-600 hover:to-purple-700 transition-all duration-300
                           shadow-lg hover:shadow-xl text-white hover:scale-105 transform animate-fade-in-delay-2
                           ${otpLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {otpLoading ? 'Verifying...' : 'Verify OTP'}
              </button>

              <p className="text-sm text-center text-gray-300 animate-fade-in-delay-2">
                Didn't receive OTP?{" "}
                <button
                  type="button"
                  onClick={() => {
                    // Resend OTP
                    fetch("http://localhost:8000/api/auth/send-otp", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ phone: userData.phone }),
                      credentials: "include"
                    }).then(() => toast.success("OTP sent again!"));
                  }}
                  className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
                >
                  Resend
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
