// Header.jsx
import React, { useState, useEffect } from "react";
import "./Header.css";
import mic from "./assets/mic.webp";

import {
  Navbar,
  Container,
  Form,
  FormControl,
  Button,
  Nav,
} from "react-bootstrap";

import {
  Search,
  ShoppingCart as Cart,
  MapPin,
} from "lucide-react";

// ✅ Import Login Modal
import LoginModal from "./LoginModal";

const Header = () => {

  const [search, setSearch] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [location, setLocation] = useState("Select location");
  const [loading, setLoading] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // ✅ Login State
  const [showLogin, setShowLogin] = useState(false);

  // ✅ User Logged In
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Account Popup
  const [showAccount, setShowAccount] = useState(false);

  // 📍 Load saved location
  useEffect(() => {
    const saved = localStorage.getItem("location");
    if (saved) setLocation(saved);

    // ✅ Check login
    const user = localStorage.getItem("userPhone");

    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  // 📍 Detect location
  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );

          const data = await res.json();

          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            "Your Area";

          setLocation(city);
          localStorage.setItem("location", city);

        } catch {
          alert("Location fetch failed");
        }

        setLoading(false);
      },
      () => {
        setLoading(false);
        alert("Permission denied");
      }
    );
  };

  // 🎤 Voice Search
  const startVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice search not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.start();

    recognition.onresult = (event) => {
      setSearch(event.results[0][0].transcript);
    };
  };

  // 🔥 Scroll Shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("userPhone");
    setIsLoggedIn(false);
    setShowAccount(false);
  };

  return (
    <>
      <Navbar
        expand="lg"
        fixed="top"
        className={`blinkit-navbar ${scrolled ? "scrolled" : ""}`}
      >
        <Container fluid>

          {/* 🔥 Logo */}
          <Navbar.Brand href="/" className="blinkit-logo">
            <span className="blink-text">blink</span>
            <span className="it-text">it</span>
          </Navbar.Brand>

          {/* 📍 Location */}
          <div className="location-box" onClick={detectLocation}>
            <MapPin size={18} />

            <div className="location-text">
              <span className="delivery">
                {loading ? "Detecting..." : "Delivery in 10 minutes"}
              </span>

              <span className="place">
                {location} ▼
              </span>
            </div>
          </div>

          <Navbar.Toggle />

          <Navbar.Collapse>
            <Nav className="w-100 align-items-center">

              {/* 🔍 Search */}
              <Form className="search-form mx-lg-3 flex-grow-1">

                <FormControl
                  type="search"
                  placeholder='Search...'
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="search-input"
                />

                {/* 🎤 Mic */}
                <button
                  type="button"
                  className="mic-btn"
                  onClick={startVoiceSearch}
                >
                  <img src={mic} alt="mic" />
                </button>

                <Search size={18} className="search-icon" />
              </Form>

              {/* ✅ LOGIN / ACCOUNT */}
              {!isLoggedIn ? (

                <Button
                  variant="light"
                  className="login-btn mx-2"
                  onClick={() => setShowLogin(true)}
                >
                  Login
                </Button>

              ) : (

                <div className="account-wrapper">

                  <Button
                    variant="light"
                    className="login-btn mx-2"
                    onClick={() => setShowAccount(!showAccount)}
                  >
                    Account
                  </Button>

                  {/* ACCOUNT POPUP */}
                  {showAccount && (
                    <div className="account-popup">

                      <h3>My Account</h3>

                      <p className="phone-number">
                        {localStorage.getItem("userPhone")}
                      </p>

                      <ul>
                        <li>My Orders</li>
                        <li>Saved Addresses</li>
                        <li>My Prescriptions</li>
                        <li>E-Gift Cards</li>
                        <li>FAQ's</li>
                        <li>Account Privacy</li>

                        <li onClick={handleLogout}>
                          Log Out
                        </li>
                      </ul>

                      {/* QR SECTION */}
                      <div className="qr-section">

                        <img
                          src="/images/qr.png"
                          alt="qr"
                        />

                        <div>
                          <h4>
                            Simple way to
                            get groceries
                            at your doorstep
                          </h4>

                          <p>
                            Scan the QR code and
                            download blinkit app
                          </p>
                        </div>

                      </div>

                    </div>
                  )}

                </div>

              )}

              {/* 🛒 Cart */}
              <Button className="cart-btn">

                <Cart size={18} className="me-2" />

                Cart

                {cartCount > 0 && (
                  <span className="cart-badge">
                    {cartCount}
                  </span>
                )}

              </Button>

            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ✅ LOGIN MODAL */}
      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onLogin={(phone) => {
            localStorage.setItem("userPhone", phone);
            setIsLoggedIn(true);
            setShowLogin(false);
          }}
        />
      )}
    </>
  );
};

export default Header;