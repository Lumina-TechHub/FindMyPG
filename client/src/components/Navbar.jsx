import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {toast} from "react-toastify"
// import { clearAuthUser } from "../utils/Storage";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  const closeNavbar = () => {
    setIsOpen(false);
  };

  async function handleLogout() {
    const response=await fetch("http://localhost:8000/api/auth/logout", {
      method: "POST",
      credentials: "include"
    });
    if(response.ok){
      toast.success("Logged out successfully")
    }
    navigate("/login");
  }

  const navItems = [
    { name: "Home", path: "/dashboard", icon: "🏠" },
    { name: "About", path: "/about", icon: "ℹ️" },
    { name: "Find a PG", path: "/find-pg", icon: "🔍" },
    { name: "Profile", path: "/profile", icon: "👤" },
    { name: "Contact", path: "/contact", icon: "✉️" },
  ];

  return (
    <>
      {/* Floating Hamburger Button */}
      <button
        onClick={toggleNavbar}
        className={`fixed top-6 left-6 z-50 w-14 h-14 rounded-full shadow-2xl transition-all duration-300 ease-in-out transform hover:scale-110 animate-float ${
          isOpen 
            ? 'bg-[conic-gradient(var(--tw-gradient-stops))] from-[#2d5c7f] via-[#fff1a8] to-[#ff8f56]' 
            : 'bg-[conic-gradient(var(--tw-gradient-stops))] from-[#2d5c7f] via-[#fff1a8] to-[#ff8f56]'
        }`}
        style={{
          boxShadow: isOpen 
            ? '0 0 30px rgba(239, 68, 68, 0.6), 0 0 60px rgba(236, 72, 153, 0.4)' 
            : '0 0 30px rgba(14, 165, 233, 0.6), 0 0 60px rgba(59, 130, 246, 0.4)'
        }}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Animated Hamburger Lines */}
          <div className="w-6 h-6 flex flex-col justify-center items-center">
            <span 
              className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ease-in-out transform ${
                isOpen ? 'rotate-45 translate-y-1' : 'translate-y-0'
              }`}
            />
            <span 
              className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ease-in-out transform mt-1 ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span 
              className={`block w-5 h-0.5 bg-white rounded-full transition-all duration-300 ease-in-out transform mt-1 ${
                isOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0'
              }`}
            />
          </div>
        </div>
      </button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={closeNavbar}
        />
      )}

      {/* Sidebar Navigation */}
      <div 
        className={`fixed top-0 left-0 h-full w-80 bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-600 transform transition-transform duration-300 ease-in-out z-50 shadow-2xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/20">
          <h2 className="text-2xl font-bold text-white">FindMyPg</h2>
          <p className="text-white/80 text-sm mt-1">Your perfect accommodation</p>
        </div>

        {/* Navigation Items */}
        <nav className="p-6">
          <ul className="space-y-4">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  onClick={closeNavbar}
                  className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ease-in-out transform hover:scale-105 ${
                    location.pathname === item.path
                      ? 'bg-white/20 text-white shadow-lg backdrop-blur-sm'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-medium text-lg">{item.name}</span>
                  {location.pathname === item.path && (
                    <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse" />
                  )}
                </Link>
              </li>
            ))}
            {/* Logout Button */}
            <li>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ease-in-out transform hover:scale-105 text-white/90 hover:bg-red-600 hover:text-white w-full"
              >
                <span className="text-2xl">🚪</span>
                <span className="font-medium text-lg">Logout</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
            <p className="text-white/80 text-sm text-center">
              Made with ❤️ for students
            </p>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
          <div className="w-1 h-20 bg-white/20 rounded-full animate-pulse" />
        </div>
        <div className="absolute top-1/4 right-8 transform -translate-y-1/2">
          <div className="w-2 h-2 bg-white/40 rounded-full animate-bounce" />
        </div>
        <div className="absolute bottom-1/4 right-8 transform -translate-y-1/2">
          <div className="w-1 h-1 bg-white/60 rounded-full animate-ping" />
        </div>
        
        {/* Floating particles */}
        <div className="absolute top-1/3 left-4">
          <div className="w-1 h-1 bg-white/30 rounded-full animate-twinkle" />
        </div>
        <div className="absolute bottom-1/3 left-6">
          <div className="w-1 h-1 bg-white/50 rounded-full animate-twinkle-delay" />
        </div>
        <div className="absolute top-2/3 left-8">
          <div className="w-1 h-1 bg-white/40 rounded-full animate-twinkle" />
        </div>
      </div>
    </>
  );
}
