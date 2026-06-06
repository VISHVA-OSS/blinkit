// LoginModal.jsx
import React, { useState } from "react";
import "./LoginModal.css";
import { ArrowLeft } from "lucide-react";

export default function LoginModal({ onClose, onLogin }) {
  const [phone, setPhone] = useState("");

  // ✅ Check if number length is 10
  const isValid = phone.length === 10;

  // ✅ Submit Function
  const handleSubmit = () => {
    if (!isValid) return;

    // ✅ Save phone number
    localStorage.setItem("userPhone", phone);

    // ✅ Login Success
    if (onLogin) {
      onLogin(phone);
    }

    // ✅ Close Modal
    onClose();
  };

  return (
    <div className="overlay">
      <div className="login-modal">

        {/* Back Button */}
        <button className="back-btn" onClick={onClose}>
          <ArrowLeft size={22} />
        </button>

        {/* Logo */}
        <div className="logo-box">
          <img src="/images/login.png" alt="blinkit" />
        </div>

        {/* Heading */}
        <h1>India&apos;s last minute app</h1>

        <p className="sub-text">
          Log in or Sign up
        </p>

        {/* Input */}
        <div className="phone-input">
          <span>+91</span>

          <input
            type="tel"
            placeholder="Enter mobile number"
            value={phone}
            maxLength={10}
            onChange={(e) => {

              // ✅ Allow only numbers
              const value = e.target.value.replace(/\D/g, "");

              setPhone(value);
            }}
          />
        </div>

        {/* Continue Button */}
        <button
          className={`continue-btn ${isValid ? "active" : ""}`}
          disabled={!isValid}
          onClick={handleSubmit}
        >
          Continue
        </button>

        {/* Footer */}
        <p className="terms">
          By continuing, you agree to our{" "}
          <a href="/">Terms of service</a> &{" "}
          <a href="/">Privacy policy</a>
        </p>

      </div>
    </div>
  );
}