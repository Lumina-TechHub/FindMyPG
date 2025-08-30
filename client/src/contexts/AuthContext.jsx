import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();
const REMEMBER_EMAIL_KEY = "pgfinder_remember_email";

// Function to get cookie value by name
function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check authentication status on app load
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Verify with backend directly
      const response = await fetch("http://localhost:8000/api/auth/me", {
        method: "GET",
        credentials: "include"
      });

      if (response.ok) {
        const userData = await response.json();
        setUser(userData);
      } else if (response.status === 401) {
        // If backend returns 401 (invalid token), redirect to login
        console.log("Authentication failed - redirecting to login");
        setUser(null);
        // Clear any potentially invalid local state
        localStorage.removeItem(REMEMBER_EMAIL_KEY);
        // Redirect to login page
        navigate("/login", { replace: true });
      } else {
        // For other errors, just clear local state
        setUser(null);
      }
    } catch (error) {
      console.error("Auth status check failed:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (userData) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      // Call backend logout endpoint
      await fetch("http://localhost:8000/api/auth/logout", {
        method: "POST",
        credentials: "include"
      });
    } catch (error) {
      console.error("Logout API call failed:", error);
    } finally {
      // Always clear local state
      setUser(null);
      localStorage.removeItem(REMEMBER_EMAIL_KEY);
      // Redirect to login page
      navigate("/login", { replace: true });
    }
  };

  const isAuthenticated = async () => {
    try {
      // Verify with backend directly
      const response = await fetch("http://localhost:8000/api/auth/me", {
        method: "GET",
        credentials: "include"
      });
      
      if (response.status === 401) {
        // If token is invalid, trigger logout and redirect
        await logout();
        return false;
      }
      
      return response.ok;
    } catch (error) {
      console.error("Authentication check failed:", error);
      return false;
    }
  };

  // Remember email functionality
  const setRememberedEmail = (email) => {
    if (email) localStorage.setItem(REMEMBER_EMAIL_KEY, email);
    else localStorage.removeItem(REMEMBER_EMAIL_KEY);
  };

  const getRememberedEmail = () => {
    return localStorage.getItem(REMEMBER_EMAIL_KEY) || "";
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated,
    loading,
    checkAuthStatus,
    setRememberedEmail,
    getRememberedEmail
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
