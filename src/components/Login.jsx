import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Auth.css';

export default function Login({ setName, setKirganuser }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch users for authentication
    fetch("https://689c7c5858a27b18087e5fc6.mockapi.io/users/user")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Fetch error:", err));
    
    // Trigger entrance animation
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Simulate loading delay for better UX
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user = users.find(
        (item) => item.email === formData.email && item.password === formData.password
      );

      if (user) {
        // Store user data
        setKirganuser(user);
        setName(user.name);
        localStorage.setItem("kirganuser", JSON.stringify(user));
        localStorage.setItem("name", user.name);
        
        // Success - navigate to home
        navigate("/home");
      } else {
        setError("Invalid email or password. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      {/* Animated Background Elements */}
      <div className="bg-elements">
        <div className="floating-blob blob-1"></div>
        <div className="floating-blob blob-2"></div>
        <div className="floating-blob blob-3"></div>
        <div className="floating-blob blob-4"></div>
      </div>

      {/* Main Auth Card */}
      <div className={`auth-card ${isVisible ? 'visible' : ''}`}>
        <div className="auth-header">
          <div className="auth-logo">
            <div className="logo-icon">
              <svg viewBox="0 0 40 40" className="logo-svg">
                <rect x="8" y="15" width="24" height="20" className="building-main" />
                <rect x="12" y="10" width="16" height="25" className="building-tower" />
                <circle cx="20" cy="6" r="2" className="crown" />
              </svg>
            </div>
          </div>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to access your premium real estate portal</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address
            </label>
            <div className="input-wrapper">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter your email"
                required
              />
              <div className="input-glow"></div>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <div className="input-wrapper">
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter your password"
                required
              />
              <div className="input-glow"></div>
            </div>
          </div>

          {error && (
            <div className="error-message">
              <div className="error-icon">⚠</div>
              <span>{error}</span>
            </div>
          )}

          <button 
            type="submit" 
            className={`auth-button ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            <span className="button-text">
              {isLoading ? 'Signing In...' : 'Sign In'}
            </span>
            <div className="button-glow"></div>
            {isLoading && <div className="button-spinner"></div>}
          </button>

          <div className="auth-divider">
            <span>New to our platform?</span>
          </div>

          <Link to="/sign" className="auth-link">
            <span>Create an account</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </form>
      </div>

      {/* Decorative Elements */}
      <div className="decorative-grid">
        <div className="grid-line"></div>
        <div className="grid-line"></div>
        <div className="grid-line"></div>
        <div className="grid-line"></div>
      </div>
    </div>
  );
}
