import React, { useEffect, useState } from "react";
import Loader from "./Loader";
import "./Main.css";
import { Link } from "react-router-dom";

export default function Asos({ setCard, card }) {
  const [api, setApi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    fetch("https://688a16e14c55d5c73954f244.mockapi.io/UmarovCvarteera/Umarov")
      .then((response) => response.json())
      .then((data) => {
        setApi(data);
        setLoading(false);
        setTimeout(() => setIsVisible(true), 300);
      })
      .catch((error) => {
        console.error("Xatolik:", error);
        setLoading(false);
      });
  }, []);

  const handleCardHover = (cardId) => {
    setHoveredCard(cardId);
  };

  const handleCardLeave = () => {
    setHoveredCard(null);
  };

  const handleBuyClick = (property) => {
    console.log("Purchase initiated for:", property.title);
    alert(`Interested in ${property.title}? Contact us for more details!`);
  };

  if (loading) return <Loader />;

  return (
    <main className="main-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="title-line">Discover Your</span>
              <span className="title-line accent">Dream Property</span>
            </h1>
            <p className="hero-description">
              Experience luxury living with our curated collection of premium
              apartments and houses. Each property is carefully selected to
              offer the finest in modern comfort and elegance.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary hero-btn">
                <span>Explore Properties</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 1L15 8L8 15M15 8H1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button className="btn btn-secondary hero-btn">
                <span>Contact Agent</span>
              </button>
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Premium Properties</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">98%</span>
              <span className="stat-label">Client Satisfaction</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Years Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section className="properties-section" id="properties">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Properties</h2>
            <p className="section-description">
              Discover exceptional homes that define luxury living
            </p>
          </div>

          <div className={`properties-grid ${isVisible ? "animate-in" : ""}`}>
            <div className="box">
              {api.map((item, index) => (
                <div
                  className={`card ${hoveredCard === item.id ? "hovered" : ""}`}
                  key={item.id}
                  onMouseEnter={() => handleCardHover(item.id)}
                  onMouseLeave={handleCardLeave}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="card-image">
                    <img src={item.img} alt={item.title} />
                    <div className="card-overlay">
                      <div className="overlay-content">
                        <button
                          className="quick-view-btn"
                          onClick={(e) => {
                            e.preventDefault();
                            alert(`Quick view for ${item.title}`);
                          }}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                          >
                            <path
                              d="M1 10C1 10 4 4 10 4C16 4 19 10 19 10C19 10 16 16 10 16C4 16 1 10 1 10Z"
                              stroke="currentColor"
                              strokeWidth="2"
                            />
                            <circle
                              cx="10"
                              cy="10"
                              r="3"
                              stroke="currentColor"
                              strokeWidth="2"
                            />
                          </svg>
                          Quick View
                        </button>
                      </div>
                    </div>
                    <div className="property-badge">
                      <span className="badge-text">Premium</span>
                    </div>
                  </div>

                  <div className="card-content">
                    <div className="property-header">
                      <h2
                        style={{ fontSize: "20px" }}
                        className="property-title"
                      >
                        {item.title}
                      </h2>
                      <div className="property-price">
                        <span className="price-amount">
                          ${item.price?.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <p className="property-description">
                      {" "}
                      Cvartira id: {item.id}
                    </p>
                    <div className="property-actions">
                      <button
                        onClick={() => setCard((prev) => [...prev, item])}
                        className="buy-button"
                      >
                        <span className="button-text">Add</span>
                        <div className="button-ripple"></div>
                        <div className="button-glow"></div>
                      </button>
                      <Link
                        to={`/property/${item.id}`}
                        className="view-details-link"
                      >
                        View Details
                      </Link>
                    </div>
                    
                  </div>

                  <div className="card-floating-elements">
                    <div className="floating-element element-1"></div>
                    <div className="floating-element element-2"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
  
}
