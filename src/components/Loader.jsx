import React, { useState, useEffect } from 'react'
import './Loader.css'

export default function Loader() {
  const [loadingText, setLoadingText] = useState('Loading')
  
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingText(prev => {
        if (prev === 'Loading...') return 'Loading'
        return prev + '.'
      })
    }, 500)
    
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="loader-container">
      {/* Animated Background */}
      <div className="loader-background">
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>
      
      {/* Main Loading Content */}
      <div className="loader-content">
        {/* Logo */}
        <div className="loader-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 100 100" className="building-icon">
              <rect x="20" y="30" width="60" height="60" className="building-base" />
              <rect x="30" y="20" width="40" height="70" className="building-top" />
              <rect x="25" y="35" width="8" height="8" className="window" />
              <rect x="37" y="35" width="8" height="8" className="window" />
              <rect x="49" y="35" width="8" height="8" className="window" />
              <rect x="61" y="35" width="8" height="8" className="window" />
              <rect x="25" y="47" width="8" height="8" className="window" />
              <rect x="37" y="47" width="8" height="8" className="window" />
              <rect x="49" y="47" width="8" height="8" className="window" />
              <rect x="61" y="47" width="8" height="8" className="window" />
              <rect x="35" y="25" width="8" height="8" className="window top-window" />
              <rect x="47" y="25" width="8" height="8" className="window top-window" />
              <rect x="35" y="65" width="8" height="8" className="window" />
              <rect x="47" y="65" width="8" height="8" className="window" />
              <rect x="59" y="65" width="8" height="8" className="window" />
            </svg>
          </div>
          <h1 className="logo-text">Umarov</h1>
          <p className="logo-subtitle">Premium Real Estate</p>
        </div>

        {/* Animated Spinner */}
        <div className="loader-spinner">
          <div className="spinner-ring">
            <div className="spinner-segment"></div>
            <div className="spinner-segment"></div>
            <div className="spinner-segment"></div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="loader-text">
          <span className="loading-message">{loadingText}</span>
        </div>

        {/* Progress Bar */}
        <div className="loader-progress">
          <div className="progress-bar">
            <div className="progress-fill"></div>
          </div>
        </div>
      </div>

      {/* Subtle Particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className={`particle particle-${i % 4 + 1}`}></div>
        ))}
      </div>
    </div>
  )
}
