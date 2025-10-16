import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/index.scss";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogin = () => {
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div className="navbar">
      {!isAuthenticated ? (
        <>
          <button
            id="login-button"
            className={`nav-button ${
              location.pathname === "/login" ? "active" : ""
            }`}
            onClick={handleLogin}
          >
            Login
          </button>
          <button
            id="register-button"
            className={`nav-button ${
              location.pathname === "/register" ? "active" : ""
            }`}
            onClick={handleRegister}
          >
            Register
          </button>
        </>
      ) : (
        <>
          <button
            id="dashboard-button"
            className={`nav-button ${
              location.pathname === "/dashboard" ? "active" : ""
            }`}
            onClick={handleDashboard}
          >
            Dashboard
          </button>
          <span className="user-info">Welcome, {user?.name}</span>
          <button
            id="logout-button"
            className="nav-button logout"
            onClick={handleLogout}
          >
            Logout
          </button>
        </>
      )}
    </div>
  );
}
