import React from 'react'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    const email = e.target.email.value
    if (email) {
      alert(`Thank you for subscribing with email: ${email}`)
      e.target.email.value = ''
    }
  }

  const handleSocialClick = (platform) => {
    alert(`Redirecting to ${platform}...`)
  }

  return (
    <footer className="premium-footer">
      <div className="footer-background">
        <div className="footer-overlay"></div>
      </div>

      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Company Info */}
          <div className="footer-section company-info">
            <div className="footer-logo">
              <div className="footer-logo-icon">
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
              <div className="footer-brand">
                <span className="brand-name">Umarov</span>
                <span className="brand-tagline">Premium Real Estate</span>
              </div>
            </div>
            <p className="company-description">
              Experience luxury living with our curated collection of premium properties. 
              We specialize in finding the perfect home that matches your lifestyle and dreams.
            </p>
            <div className="company-stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Properties</span>
              </div>
              <div className="stat">
                <span className="stat-number">98%</span>
                <span className="stat-label">Satisfaction</span>
              </div>
              <div className="stat">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3 className="section-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="#properties" className="footer-link">Properties</a></li>
              <li><a href="#services" className="footer-link">Services</a></li>
              <li><a href="#about" className="footer-link">About Us</a></li>
              <li><a href="#contact" className="footer-link">Contact</a></li>
              <li><a href="/login" className="footer-link">Admin Panel</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h3 className="section-title">Our Services</h3>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Property Sales</a></li>
              <li><a href="#" className="footer-link">Property Rental</a></li>
              <li><a href="#" className="footer-link">Property Management</a></li>
              <li><a href="#" className="footer-link">Investment Consulting</a></li>
              <li><a href="#" className="footer-link">Market Analysis</a></li>
              <li><a href="#" className="footer-link">Legal Support</a></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="footer-section contact-section">
            <h3 className="section-title">Get In Touch</h3>
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 1L3 6V18H7V13H13V18H17V6L10 1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Office</span>
                  <span className="contact-value">123 Luxury Avenue, Premium District</span>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M2 3L18 3C18.5523 3 19 3.44772 19 4V16C19 16.5523 18.5523 17 18 17H2C1.44772 17 1 16.5523 1 16V4C1 3.44772 1.44772 3 2 3Z" stroke="currentColor" strokeWidth="1.5"/>
                    <path d="M19 4L10 11L1 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">info@umarov-realestate.com</span>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M2 3H6L8 8L5.5 10.5C6.91671 13.083 8.91671 15.083 11.5 16.5L14 14L19 16V20C19 20.5523 18.5523 21 18 21C8.61131 21 1 13.3887 1 4C1 3.44772 1.44772 3 2 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="contact-details">
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+1 (555) 123-4567</span>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            
          </div>
        </div>

        {/* Social Media & Bottom */}
        <div className="footer-bottom">
          <div className="social-media">
            <h4 className="social-title">Follow Us</h4>
            <div className="social-links">
              <button 
                className="social-link facebook"
                onClick={() => handleSocialClick('Facebook')}
                aria-label="Facebook"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 2H15C13.6739 2 12.4021 2.52678 11.4645 3.46447C10.5268 4.40215 10 5.67392 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73478 14.1054 6.48043 14.2929 6.29289C14.4804 6.10536 14.7348 6 15 6H18V2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              
              <button 
                className="social-link instagram"
                onClick={() => handleSocialClick('Instagram')}
                aria-label="Instagram"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2"/>
                  <path d="M16 11.37C16.1234 12.2022 15.9813 13.0522 15.5938 13.799C15.2063 14.5458 14.5931 15.1514 13.8416 15.5297C13.0901 15.9079 12.2384 16.0396 11.4078 15.9059C10.5771 15.7723 9.80976 15.3801 9.21484 14.7852C8.61992 14.1902 8.22773 13.4229 8.09407 12.5922C7.9604 11.7615 8.09207 10.9099 8.47033 10.1584C8.84859 9.40685 9.45419 8.79374 10.201 8.40624C10.9478 8.01874 11.7978 7.87658 12.63 8C13.4789 8.12588 14.2649 8.52146 14.8717 9.1283C15.4785 9.73515 15.8741 10.5211 16 11.37Z" stroke="currentColor" strokeWidth="2"/>
                  <path d="M17.5 6.5H17.51" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              
              <button 
                className="social-link twitter"
                onClick={() => handleSocialClick('Twitter')}
                aria-label="Twitter"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M23 3C22.0424 3.67548 20.9821 4.19211 19.86 4.53C19.2577 3.83751 18.4573 3.34669 17.567 3.12393C16.6767 2.90116 15.7395 2.95718 14.8821 3.284C14.0247 3.61083 13.2884 4.19445 12.773 4.95371C12.2575 5.71297 11.9877 6.61234 12 7.53V8.53C10.2426 8.57557 8.50127 8.18581 6.93101 7.39624C5.36074 6.60667 4.01032 5.43666 3 4C3 4 -1 13 8 17C5.94053 18.398 3.48716 19.0989 1 19C10 24 21 19 21 7.5C20.9991 7.22145 20.9723 6.94359 20.92 6.67C21.9406 5.66349 22.6608 4.39271 23 3V3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              
              <button 
                className="social-link linkedin"
                onClick={() => handleSocialClick('LinkedIn')}
                aria-label="LinkedIn"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8V8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="2" y="9" width="4" height="12" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="footer-copyright">
            <div className="copyright-text">
              <p>&copy; {currentYear} Umarov Premium Real Estate. All rights reserved.</p>
              <div className="legal-links">
                <a href="#" className="legal-link">Privacy Policy</a>
                <span className="separator">•</span>
                <a href="#" className="legal-link">Terms of Service</a>
                <span className="separator">•</span>
                <a href="#" className="legal-link">Cookie Policy</a>
              </div>
            </div>
            <div className="footer-signature">
              <span>Crafted with</span>
              <span className="heart">♥</span>
              <span>for luxury living</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
