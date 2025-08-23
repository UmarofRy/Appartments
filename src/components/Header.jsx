import React, { useState, useEffect } from "react";
import "./Header.css";
import { Link } from "react-router-dom";

function Header({ kirganuser, setKirganuser, card, setCard }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  let profileImg = [
    {
      avatar:
        "https://img.freepik.com/premium-vector/cute-woman-avatar-profile-vector-illustration_1058532-14592.jpg",
    },
    {
      avatar:
        "https://static.vecteezy.com/system/resources/previews/002/002/403/non_2x/man-with-beard-avatar-character-isolated-icon-free-vector.jpg",
    },
    {
      avatar:
        "https://www.svgrepo.com/show/384674/account-avatar-profile-user-11.svg",
    },
    {
      avatar:
        "https://www.pngall.com/wp-content/uploads/12/Avatar-Profile-PNG-Image-File.png",
    },
  ];

  const [Modal2, setModal2] = useState(false);
  const [AvatarImg, setAvatarImg] = useState("");

  useEffect(() => {
    if (!AvatarImg || !kirganuser?.id) return;

    fetch(
      `https://689c7c5858a27b18087e5fc6.mockapi.io/users/user/${kirganuser.id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatar: AvatarImg }),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("Updated:", data);

        setKirganuser(data);
      })
      .catch((err) => console.error("Error updating user:", err));
  }, [AvatarImg, kirganuser?.id, setKirganuser]);

  const ochrishCart = (indexToRemove) => {
    const updatedCart = card.filter((_, index) => index !== indexToRemove);
    setCard(updatedCart);
  };

  return (
    <header className={`premium-header ${isScrolled ? "scrolled" : ""}`}>
      <div className="header-container">
        {/* Logo Section */}
        <div className="header-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 40 40" className="logo-svg">
              <rect
                x="8"
                y="15"
                width="24"
                height="20"
                className="building-main"
              />
              <rect
                x="12"
                y="10"
                width="16"
                height="25"
                className="building-tower"
              />
              <rect
                x="10"
                y="18"
                width="3"
                height="3"
                className="window-small"
              />
              <rect
                x="15"
                y="18"
                width="3"
                height="3"
                className="window-small"
              />
              <rect
                x="20"
                y="18"
                width="3"
                height="3"
                className="window-small"
              />
              <rect
                x="25"
                y="18"
                width="3"
                height="3"
                className="window-small"
              />
              <rect
                x="10"
                y="23"
                width="3"
                height="3"
                className="window-small"
              />
              <rect
                x="15"
                y="23"
                width="3"
                height="3"
                className="window-small"
              />
              <rect
                x="20"
                y="23"
                width="3"
                height="3"
                className="window-small"
              />
              <rect
                x="25"
                y="23"
                width="3"
                height="3"
                className="window-small"
              />
              <rect
                x="14"
                y="12"
                width="3"
                height="3"
                className="window-small tower-window"
              />
              <rect
                x="20"
                y="12"
                width="3"
                height="3"
                className="window-small tower-window"
              />
              <circle cx="20" cy="6" r="2" className="crown" />
            </svg>
          </div>
          <div className="logo-text">
            <span className="brand-name">Umarov </span>
            <span className="brand-tagline">Premium Real Estate</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className={`header-nav ${isMobileMenuOpen ? "mobile-open" : ""}`}>
          <Link to="/" className="nav-link active">
            <span className="nav-text">Home</span>
            <div className="nav-glow"></div>
          </Link>
          <a href="#properties" className="nav-link">
            <span className="nav-text">Properties</span>
            <div className="nav-glow"></div>
          </a>

          <Link to="/contact" className="nav-link">
            <span className="nav-text">Contact</span>
            <div className="nav-glow"></div>
          </Link>

          <div className="profileDiv">
            <h5>{kirganuser?.name}</h5>
            <img
              onClick={() => setModal2(!Modal2)}
              className="DefaultAvatarImg"
              src={
                kirganuser?.avatar ||
                "https://static.vecteezy.com/system/resources/previews/049/086/598/non_2x/gold-membership-icon-default-avatar-profile-icon-membership-icon-social-media-user-image-illustration-vector.jpg"
              }
              alt={kirganuser?.name}
            />
          </div>
        </nav>

        <div className="cart-container" onClick={() => setIsCartOpen(true)}>
          <img className="baket" src="../public/1.png" alt="cart" />
          {card?.length > 0 && (
            <span className="cart-count">{card.length}</span>
          )}
        </div>

        {isCartOpen && (
          <div className="ModalBackdrop" onClick={() => setIsCartOpen(false)}>
            <div
              className="ModalContainer"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="ModalHeader">Savatcha</h2>

              <div className="KarzinaBox">
                {card.map((item, index) => (
                  <div key={index} className="cart-item">
                    <div className="MiniCartItem">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="cart-item-image"
                      />
                      <div className="cart-item-details">
                        <h4 className="cart-item-title">{item.title}</h4>
                        <p className="cart-item-price">${item.price}</p>
                      </div>
                    </div>

                    <div
                      className="mark"
                    >
                      <button className="check">✔</button>
                      <button className="x"  onClick={() => ochrishCart(index)} >✖</button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                className="close-btn"
                onClick={() => setIsCartOpen(false)}
              >
                Yopish
              </button>
            </div>
          </div>
        )}

        {Modal2 && (
          <div className="ModalBackdrop" onClick={() => setModal2(false)}>
            <div
              className="ModalContainer"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="ModalHeader">Choose Your Avatar</h2>
              <div className="ProfileAvatarImg2">
                <div className="ProfileAvatarImg">
                  {profileImg.map((item, index) => (
                    <img
                      key={index}
                      src={item.avatar}
                      alt={`Avatar ${index + 1}`}
                      onClick={() => setAvatarImg(item.avatar)}
                    />
                  ))}
                </div>
                              <button
                className="close-btn"
                onClick={() => setModal2(false)}
              >
                Yopish
              </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu Toggle */}
        <button
          className={`mobile-toggle ${isMobileMenuOpen ? "active" : ""}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span className="toggle-line"></span>
          <span className="toggle-line"></span>
          <span className="toggle-line"></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div className="mobile-menu">
            <nav className="mobile-nav">
              <Link
                to="/"
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <a
                href="#properties"
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Properties
              </a>
              <a
                href="#services"
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Services
              </a>
              <a
                href="#about"
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </a>
              <Link
                to="/contact"
                className="mobile-nav-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                to="/login"
                className="mobile-nav-link admin"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Admin Panel
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
