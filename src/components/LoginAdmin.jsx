import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './LoginAdmin.css'

function LoginAdmin() {
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  // Clear errors when user types
  useEffect(() => {
    if (errors.login && login) {
      setErrors(prev => ({ ...prev, login: '' }))
    }
    if (errors.password && password) {
      setErrors(prev => ({ ...prev, password: '' }))
    }
  }, [login, password, errors])

  const validateForm = () => {
    const newErrors = {}
    
    if (!login.trim()) {
      newErrors.login = 'Username is required'
    }
    
    if (!password.trim()) {
      newErrors.password = 'Password is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsLoading(true)
    
    // Simulate API call delay
    setTimeout(() => {
      if (login === 'Umarov' && password === '1818ea44') {
        navigate('/admin')
      } else {
        setErrors({ 
          general: 'Invalid username or password. Please try again.' 
        })
      }
      setIsLoading(false)
    }, 1000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin(e)
    }
  }

  return (
    <div className="login-container">
      {/* Background Elements */}
      <div className="login-background">
        <div className="bg-gradient"></div>
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      {/* Login Card */}
      <div className="login-card">
        {/* Header */}
        <div className="login-header">
          <div className="login-logo">
            <div className="logo-icon">
              <svg viewBox="0 0 40 40" className="logo-svg">
                <rect x="8" y="15" width="24" height="20" className="building-main" />
                <rect x="12" y="10" width="16" height="25" className="building-tower" />
                <rect x="10" y="18" width="3" height="3" className="window-small" />
                <rect x="15" y="18" width="3" height="3" className="window-small" />
                <rect x="20" y="18" width="3" height="3" className="window-small" />
                <rect x="25" y="18" width="3" height="3" className="window-small" />
                <rect x="14" y="12" width="3" height="3" className="window-small tower-window" />
                <rect x="20" y="12" width="3" height="3" className="window-small tower-window" />
                <circle cx="20" cy="6" r="2" className="crown" />
              </svg>
            </div>
            <div className="logo-text">
              <h1 className="brand-name">Umarov</h1>
              <p className="brand-subtitle">Admin Access</p>
            </div>
          </div>
          <div className="login-welcome">
            <h2 className="welcome-title">Welcome Back</h2>
            <p className="welcome-subtitle">Please sign in to access the admin panel</p>
          </div>
        </div>

        {/* Login Form */}
        <form className="login-form" onSubmit={handleLogin}>
          {/* General Error */}
          {errors.general && (
            <div className="error-message general-error">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 6V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M10 14H10.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              {errors.general}
            </div>
          )}

          {/* Username Field */}
          <div className="form-group">
            <label className="form-label">
              <span className="label-text">Username</span>
              <span className="label-required">*</span>
            </label>
            <div className={`input-wrapper ${errors.login ? 'error' : ''} ${login ? 'filled' : ''}`}>
              <div className="input-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="currentColor"/>
                  <path d="M10 12.5C4.47715 12.5 0 16.9772 0 22.5H20C20 16.9772 15.5228 12.5 10 12.5Z" fill="currentColor"/>
                </svg>
              </div>
              <input
                type="text"
                className="form-input"
                placeholder="Enter your username"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                onKeyPress={handleKeyPress}
                autoComplete="username"
                disabled={isLoading}
              />
              <div className="input-border"></div>
            </div>
            {errors.login && (
              <span className="error-text">{errors.login}</span>
            )}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label className="form-label">
              <span className="label-text">Password</span>
              <span className="label-required">*</span>
            </label>
            <div className={`input-wrapper ${errors.password ? 'error' : ''} ${password ? 'filled' : ''}`}>
              <div className="input-icon">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <rect x="3" y="8" width="14" height="10" rx="2" ry="2" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M7 8V6C7 3.79086 8.79086 2 11 2H9C11.2091 2 13 3.79086 13 6V8" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={handleKeyPress}
                autoComplete="current-password"
                disabled={isLoading}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isLoading}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M14.12 14.12C13.0736 15.0479 11.7123 15.6235 10.26 15.74C5.74 15.74 2.5 10 2.5 10C3.90914 7.85283 5.99097 6.1716 8.46 5.18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M11.88 5.88C13.1281 6.41693 14.2228 7.25846 15.06 8.33C16.24 9.82 17.5 10 17.5 10C17.5 10 16.24 13.18 13.06 15.83" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8.46997 12.28C8.16154 11.9049 7.99805 11.4273 8.00895 10.9355C8.01985 10.4437 8.20454 9.97325 8.52814 9.61234C8.85175 9.25142 9.29098 9.02195 9.76983 8.96724C10.2487 8.91254 10.7311 9.03581 11.13 9.32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="2.5" y1="2.5" x2="17.5" y2="17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M1 10C1 10 4 4 10 4C16 4 19 10 19 10C19 10 16 16 10 16C4 16 1 10 1 10Z" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                )}
              </button>
              <div className="input-border"></div>
            </div>
            {errors.password && (
              <span className="error-text">{errors.password}</span>
            )}
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className={`login-button ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <div className="loading-spinner"></div>
                <span>Signing In...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 1L17 8L10 15M17 8H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </>
            )}
            <div className="button-shine"></div>
          </button>
        </form>

        {/* Footer */}
        <div className="login-footer">
          <div className="security-note">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L3 3V7C3 10.5 5.5 13.5 8 14C10.5 13.5 13 10.5 13 7V3L8 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 8L7.5 9.5L10.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Secured with enterprise-grade encryption</span>
          </div>
          <a href="/" className="back-link">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 15L1 8L8 1M1 8H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Homepage
          </a>
        </div>
      </div>
    </div>
  )
}

export default LoginAdmin
