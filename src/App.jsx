import { Link, Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";
import Them from "./Them.jsx";
import LogoPage from "./LogoPage.jsx";
import LoginPage from "./LoginPage.jsx";

function Signup() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    // simulate network/action delay
    setTimeout(() => {
      setLoading(false);
      setMessage("Manual signup is currently down. Try to sign up with Facebook.");
    }, 1000);
  }

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1>Create an account</h1>
        <p className="subtitle">Sign up to get started</p>

        <button className="google-btn" type="button" onClick={() => navigate('/them')}>
          <span className="fb-icon">f</span>
          Sign up with Facebook
        </button>

        <div className="divider">
          <span>or</span>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full name"
          />

          <input
            type="email"
            placeholder="Email address"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <button className="signup-btn" type="submit" disabled={loading}>
            {loading ? "Signing up..." : "Sign up"}
          </button>
        </form>

        {message && (
          <div className="fallback">
            <p>{message}</p>
            <button className="google-btn" type="button" onClick={() => navigate('/them')}>
              <span className="fb-icon">f</span>
              Sign up with Facebook
            </button>
          </div>
        )}

        <p className="login-text">
          Already have an account?{" "}
          <Link to="/login">Log in</Link>
        </p>
      </div>

      <style>{`
        * {
          box-sizing: border-box;
        }

        .signup-page {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background: #f7f7f8;
          font-family: Arial, Helvetica, sans-serif;
        }

        .signup-card {
          width: 100%;
          max-width: 420px;
          padding: 32px;
          background: white;
          border: 1px solid #e5e5e5;
          border-radius: 16px;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
        }

        .signup-card h1 {
          margin: 0;
          text-align: center;
          font-size: 28px;
          color: #111;
        }

        .subtitle {
          margin: 8px 0 24px;
          text-align: center;
          color: #777;
          font-size: 15px;
        }

        .google-btn {
          width: 100%;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 1px solid #ddd;
          border-radius: 8px;
          background: white;
          color: #222;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .google-btn:hover {
          background: #f8f8f8;
        }

        .google-btn .fb-icon {
          font-size: 20px;
          font-weight: bold;
          color: #1877F2;
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 24px 0;
          color: #999;
          font-size: 13px;
        }

        .divider::before,
        .divider::after {
          content: "";
          height: 1px;
          flex: 1;
          background: #e5e5e5;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        form input {
          width: 100%;
          height: 48px;
          padding: 0 14px;
          border: 1px solid #ddd;
          border-radius: 8px;
          outline: none;
          font-size: 15px;
        }

        form input:focus {
          border-color: #6c5ce7;
          box-shadow: 0 0 0 3px rgba(108, 92, 231, 0.12);
        }

        .signup-btn {
          width: 100%;
          height: 48px;
          margin-top: 4px;
          border: none;
          border-radius: 8px;
          background: #6c5ce7;
          color: white;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .signup-btn:hover {
          background: #5b4bd6;
        }

        .login-text {
          margin: 22px 0 0;
          text-align: center;
          color: #777;
          font-size: 14px;
        }

        .login-text a {
          color: #6c5ce7;
          font-weight: 600;
          text-decoration: none;
        }

        .login-text a:hover {
          text-decoration: underline;
        }

        @media (max-width: 480px) {
          .signup-card {
            padding: 24px 18px;
            border: none;
            box-shadow: none;
          }

          .signup-page {
            padding: 10px;
          }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/them" element={<Them />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/logo" element={<LogoPage />} />
    </Routes>
  );
}