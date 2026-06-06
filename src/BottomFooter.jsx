import React from "react";
import "./BottomFooter.css";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BsThreads } from "react-icons/bs";

export default function BottomFooter() {
  return (
    <div className="bottom-footer">

      {/* TOP ROW */}
      <div className="footer-top">

        <p className="copyright">
          © Blink Commerce Private Limited, 2016-2026
        </p>

        <div className="download-section">
          <span>Download App</span>

          <img
            src="/images/image80.webp"
            alt="App Store"
            className="store-btn"
          />
          <img
            src="/images/image81.webp"
            alt="Google Play"
            className="store-btn"
          />
        </div>

        <div className="social-icons">
          <div className="icon"><FaFacebookF /></div>
          <div className="icon"><FaXTwitter /></div>
          <div className="icon"><FaInstagram /></div>
          <div className="icon"><FaLinkedinIn /></div>
          <div className="icon"><BsThreads /></div>
        </div>

      </div>

      {/* DISCLAIMER */}
      <p className="disclaimer">
        “Blinkit” is owned & managed by "Blink Commerce Private Limited" and is
        not related, linked or interconnected in whatsoever manner or nature, to
        “GROFFR.COM” which is a real estate services business operated by
        “Redstone Consultancy Services Private Limited”.
      </p>

    </div>
  );
}