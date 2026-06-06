// Banner.jsx
import React from "react";
import "./Banner.css";

 function Banner({ onClick }) {
  return (
    <div onClick={onClick}>
      <div className="banner-right">
        <img
          src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2026-01/Frame-1437256605-2-2.jpg"
          alt="groceries"
        />
      </div>
    </div>
  );
}

export default Banner;