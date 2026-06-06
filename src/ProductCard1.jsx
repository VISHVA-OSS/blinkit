import React from "react";
import "./ProductCard1.css";

export default function ProductCard({ item }) {
  return (
    <div className="product-card">
      
      {/* Offer Badge */}
      {item.discount && (
        <div className="offer-badge">
          {item.discount}% OFF
        </div>
      )}

      <img src={item.image} alt={item.name} className="product-img" />

      <div className="time">{item.time}</div>

      <h4 className="name">{item.name}</h4>

      <p className="weight">{item.qty}</p>

      {/* ✅ Updated Price Layout */}
      <div className="price-row">
        <div className="price-box">
          <span className="price">₹{item.price}</span>
          {item.oldPrice && (
            <span className="old">₹{item.oldPrice}</span>
          )}
        </div>

        <button className="add-btn">ADD</button>
      </div>

    </div>
  );
}