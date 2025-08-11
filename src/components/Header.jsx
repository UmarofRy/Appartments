import React, { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react'
import './Header.css'

function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Load theme preference from localStorage
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark')
      document.body.className = savedTheme === 'dark' ? 'dark-mode' : 'light-mode'
    } else {
      // Default to dark mode
      document.body.className = 'dark-mode'
    }
  }, [])

  const toggleTheme = () => {
    const newMode = !isDarkMode
    setIsDarkMode(newMode)
    const theme = newMode ? 'dark' : 'light'
    localStorage.setItem('theme', theme)
    document.body.className = `${theme}-mode`
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header className={`premium-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo Section */}
        <div className="header-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 40 40" className="logo-svg">
              <rect x="8" y="15" width="24" height="20" className="building-main" />
              <rect x="12" y="10" width="16" height="25" className="building-tower" />
              <rect x="10" y="18" width="3" height="3" className="window-small" />
              <rect x="15" y="18" width="3" height="3" className="window-small" />
              <rect x="20" y="18" width="3" height="3" className="window-small" />
              <rect x="25" y="18" width="3" height="3" className="window-small" />
              <rect x="10" y="23" width="3" height="3" className="window-small" />
              <rect x="15" y="23" width="3" height="3" className="window-small" />
              <rect x="20" y="23" width="3" height="3" className="window-small" />
              <rect x="25" y="23" width="3" height="3" className="window-small" />
              <rect x="14" y="12" width="3" height="3" className="window-small tower-window" />
              <rect x="20" y="12" width="3" height="3" className="window-small tower-window" />
              <circle cx="20" cy="6" r="2" className="crown" />
            </svg>
          </div>
          <div className="logo-text">
            <span className="brand-name">Umarov</span>
            <span className="brand-tagline">Premium Real Estate</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className={`header-nav ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <a href="/" className="nav-link active">
            <span className="nav-text">Home</span>
            <div className="nav-glow"></div>
          </a>
          <a href="#properties" className="nav-link">
            <span className="nav-text">Properties</span>
            <div className="nav-glow"></div>
          </a>
          <a href="#services" className="nav-link">
            <span className="nav-text">Services</span>
            <div className="nav-glow"></div>
          </a>
          <a href="#about" className="nav-link">
            <span className="nav-text">About</span>
            <div className="nav-glow"></div>
          </a>
          <a href="#contact" className="nav-link">
            <span className="nav-text">Contact</span>
            <div className="nav-glow"></div>
          </a>
        </nav>

        {/* Theme Toggle, Admin Button & Mobile Toggle */}
        <div className="header-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
          >
            <div className="toggle-track">
              <div className={`toggle-thumb ${isDarkMode ? 'dark' : 'light'}`}>
                {isDarkMode ? <Moon size={14} /> : <Sun size={14} />}
              </div>
            </div>
          </button>

          <a href="/login" className="admin-button">
            <span className="button-text">Admin Panel</span>
            <div className="button-shine"></div>
          </a>

          {/* Mobile Menu Toggle */}
          <button 
            className={`mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <span className="toggle-line"></span>
            <span className="toggle-line"></span>
            <span className="toggle-line"></span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="mobile-menu">
            <nav className="mobile-nav">
              <a href="/" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </a>
              <a href="#properties" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                Properties
              </a>
              <a href="#services" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                Services
              </a>
              <a href="#about" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                About
              </a>
              <a href="#contact" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                Contact
              </a>
              <a href="/login" className="mobile-nav-link admin" onClick={() => setIsMobileMenuOpen(false)}>
                Admin Panel
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
