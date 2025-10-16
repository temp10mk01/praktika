import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, loading, isAuthenticated, refreshUser } = useAuth();
  const navigate = useNavigate();

  
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");

    if (token) {
      localStorage.setItem("token", token);
      if (typeof refreshUser == "function") refreshUser();
      navigate("/dashboard", { replace: true });
    }
  }, [navigate, refreshUser]);


  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login");
    }
  }, [loading, isAuthenticated, navigate]);

  if (loading) {
    return (
      <div className="loading-container">
        <p>Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <h2>Welcome to your Dashboard, {user.name}!</h2>
        <div className="user-info">
          <h3>Your Information</h3>
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>User ID:</strong> {user.id}
          </p>
        </div>
        <div className="dashboard-actions">
          <p>You are successfully logged in!</p>
          <p>
            This is a protected route that only authenticated users can access.
          </p>
        </div>
      </div>
    </div>
  );
}
