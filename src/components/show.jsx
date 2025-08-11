import React, { Component, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Bed, Bath, Square, Heart, Share2, Phone, Mail } from 'lucide-react'
import Header from './Header'
import Footer from './Footer'
import './PropertyDetails.css'
import Modal from './Modal'



export default function Show() {
  const [api2, setApi2] = useState([])
  const [loading, setLoading] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBuyClick = () => {
    setIsModalOpen(true);
  }

  useEffect(() => {
    fetch("https://688a16e14c55d5c73954f244.mockapi.io/UmarovCvarteera/Umarov")
      .then(response => response.json())
      .then(data => {
        setApi2(data)
        setLoading(false)
        setTimeout(() => setIsVisible(true), 300)
      })
      .catch(error => {
        console.error("Xatolik:", error)
        setLoading(false)
      })
  }, [])

  let { id } = useParams()
  const property = api2.find(item => item.id === id)


  const handleLike = () => {
    setIsLiked(!isLiked)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property?.title,
        text: property?.description,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  // Mock additional images array (since API only has one image)
  const images = property ? [
    property.image,
    property.image, // In real app, these would be different images
    property.image,
    property.image
  ] : []

  if (loading) {
    return (
      <div className="property-loading">
        <div className="loading-spinner"></div>
        <p>Loading premium property details...</p>
      </div>
    )
  }

  if (!property) {
    return (
      <div className="property-not-found">
        <div className="not-found-content">
          <h1>Property Not Found</h1>
          <p>The property you're looking for doesn't exist or has been removed.</p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={20} />
            Back to Properties
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="property-details-page">
      <Header />
      
      <main className={`property-details-main ${isVisible ? 'animate-in' : ''}`}>
        {/* Back Navigation */}
        <div className="property-nav">
          <div className="container">
            <Link to="/" className="back-link">
              <ArrowLeft size={20} />
              <span>Back to Properties</span>
            </Link>
          </div>
        </div>

        {/* Property Hero Section */}
        <section className="property-hero">
          <div className="container">
            <div className="property-hero-content">
              {/* Image Gallery */}
              <div className="property-gallery">
                <div className="main-image">
                  <img 
                    src={images[currentImageIndex]} 
                    alt={property.title}
                    className="hero-image"
                  />
                  <div className="image-overlay">
                    <div className="image-actions">
                      <button 
                        className={`action-btn like-btn ${isLiked ? 'liked' : ''}`}
                        onClick={handleLike}
                      >
                        <Heart size={20} fill={isLiked ? '#d4af37' : 'none'} />
                      </button>
                      <button className="action-btn share-btn" onClick={handleShare}>
                        <Share2 size={20} />
                      </button>
                    </div>
                    <div className="premium-badge">
                      <span>Premium Listing</span>
                    </div>
                  </div>
                </div>
                
                {/* Thumbnail Navigation */}
                <div className="image-thumbnails">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                      onClick={() => setCurrentImageIndex(index)}
                    >
                      <img src={img} alt={`View ${index + 1}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Property Information */}
              <div className="property-info">
                <div className="property-header">
                  <div className="property-title-section">
                    <h1 className="property-title">{property.title}</h1>
                    <div className="property-location">
                      <MapPin size={18} />
                      <span>Downtown Premium District</span>
                    </div>
                  </div>
                  
                  <div className="property-price-section">
                    <div className="price-container">
                      <span className="price-label">Starting from</span>
                      <span className="property-price">${property.price?.toLocaleString()}</span>
                      <span className="price-period">/month</span>
                    </div>
                  </div>
                </div>

                {/* Property Features */}
                <div className="property-features">
                  <div className="feature-item">
                    <Bed size={24} />
                    <span className="feature-value">3</span>
                    <span className="feature-label">Bedrooms</span>
                  </div>
                  <div className="feature-item">
                    <Bath size={24} />
                    <span className="feature-value">2</span>
                    <span className="feature-label">Bathrooms</span>
                  </div>
                  <div className="feature-item">
                    <Square size={24} />
                    <span className="feature-value">1,250</span>
                    <span className="feature-label">Sq ft</span>
                  </div>
                </div>

                {/* Property Description */}
                <div className="property-description">
                  <h3>Property Description</h3>
                  <p>{property.description}</p>
                  <p>Experience luxury living in this meticulously designed property featuring premium finishes, state-of-the-art amenities, and breathtaking views. Every detail has been carefully curated to provide an unparalleled living experience.</p>
                </div>

                {/* Action Buttons */}
                <div className="property-actions">


                  <button
        className="buy-now-btn"
        onClick={handleBuyClick}
      >
        <span className="btn-text">Buy Now</span>
        <div className="btn-glow"></div>
        <div className="btn-shine"></div>
      </button>
                  <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}/>



                  <div className="contact-actions">
                    <button className="contact-btn phone-btn">
                      <Phone size={18} />
                      <span>Call Agent</span>
                    </button>
                    <button className="contact-btn email-btn">
                      <Mail size={18} />
                      <span>Email Info</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Property Amenities */}
        <section className="property-amenities">
          <div className="container">
            <h2 className="section-title">Premium Amenities</h2>
            <div className="amenities-grid">
              <div className="amenity-item">
                <div className="amenity-icon">🏊‍♂️</div>
                <h4>Pool & Spa</h4>
                <p>Resort-style swimming pool with spa facilities</p>
              </div>
              <div className="amenity-item">
                <div className="amenity-icon">🏋️‍♂️</div>
                <h4>Fitness Center</h4>
                <p>State-of-the-art gym with premium equipment</p>
              </div>
              <div className="amenity-item">
                <div className="amenity-icon">🚗</div>
                <h4>Valet Parking</h4>
                <p>24/7 valet parking service</p>
              </div>
              <div className="amenity-item">
                <div className="amenity-icon">🏢</div>
                <h4>Concierge</h4>
                <p>Professional concierge services</p>
              </div>
              <div className="amenity-item">
                <div className="amenity-icon">🌳</div>
                <h4>Rooftop Garden</h4>
                <p>Beautifully landscaped rooftop terrace</p>
              </div>
              <div className="amenity-item">
                <div className="amenity-icon">🔒</div>
                <h4>Security</h4>
                <p>24/7 security with smart access control</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}