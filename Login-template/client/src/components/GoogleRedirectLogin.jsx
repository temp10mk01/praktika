import { useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

export default function GoogleRedirectLogin() {
  const { setAuthFromSocial } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let intervalId = null;

    function initializeGoogleButton() {
      const google = window.google;
      if (!google || !google.accounts || !google.accounts.id) {
        return false;
      }

      google.accounts.id.initialize({
        client_id:
          window.__REACT_APP_GOOGLE_CLIENT_ID ||
          "610278073421-dgultgtj7jv0ublf2ipa0983idubglkf.apps.googleusercontent.com",
        callback: async (response) => {
          if (!response?.credential) return;
          try {
            const apiResponse = await fetch("/api/auth/google", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ credential: response.credential }),
            });
            const result = await apiResponse.json();
            if (result.error) {
              console.error(
                "Google login failed:",
                result.error,
                result.details
              );
              return;
            }
            setAuthFromSocial(result.token, result.user);
            navigate("/dashboard");
          } catch (err) {
            console.error("Google login error:", err);
          }
        },
      });

      google.accounts.id.renderButton(
        document.getElementById("google-login-btn"),
        {
          theme: "outline", 
          size: "large",
          width: 240, 
        }
      );
      return true;
    }

    if (!initializeGoogleButton()) {
      intervalId = setInterval(() => {
        if (initializeGoogleButton()) {
          clearInterval(intervalId);
        }
      }, 300);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [setAuthFromSocial, navigate]);

  return <div id="google-login-btn" className="google-btn-container"></div>;
}
