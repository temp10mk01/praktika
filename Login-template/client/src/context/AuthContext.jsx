import { createContext, useContext, useState, useEffect } from "react";
import { loginUser, registerUser, getCurrentUser } from "../api/auth";

const AuthContext = createContext();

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
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (token) {
      getCurrentUser(token)
        .then((data) => {
          if (data.error) {
            console.log("Auth check failed:", data.error);
            localStorage.removeItem("token");
            setToken(null);
            setUser(null);
          } else {
            setUser(data);
          }
        })
        .catch((error) => {
          console.error("Auth check failed:", error);
          localStorage.removeItem("token");
          setToken(null);
          setUser(null);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [token]);

  const login = async (email, password) => {
    try {
      const data = await loginUser({ email, password });
      if (data.error) {
        throw new Error(data.error);
      }
      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.user);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const register = async (name, email, password) => {
    try {
      const data = await registerUser({ name, email, password });
      if (data.error) {
        throw new Error(data.error);
      }
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  // Called after social login to set token and user returned from server
  const setAuthFromSocial = (newToken, newUser) => {
    if (!newToken) return;
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setUser(newUser);
  };

  const value = {
    user,
    login,
    register,
    logout,
    setAuthFromSocial,
    loading,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
