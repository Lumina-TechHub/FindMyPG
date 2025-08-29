import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import TextInput from "../components/TextInput";
import PasswordInput from "../components/PasswordInput";
import {
  setAuthUser,
  setRememberedEmail,
  getRememberedEmail,
} from "../utils/Storage";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  useEffect(() => {
    setEmail(getRememberedEmail());
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (remember) setRememberedEmail(email);
    else setRememberedEmail("");
    setAuthUser({ email });
    nav("/dashboard");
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

            {/* Remember Me + Forgot */}
            <div className="flex items-center justify-between text-sm animate-fade-in-delay-3">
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
              className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-600 
                         hover:from-blue-600 hover:to-purple-700 transition-all duration-300 
                         shadow-lg hover:shadow-xl text-white hover:scale-105 transform animate-fade-in-delay-4"
            >
              Sign In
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
        </div>
      </div>
    </div>
  );
}
