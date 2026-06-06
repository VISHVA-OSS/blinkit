import React, { useState } from "react";
import "./ProductCard.css";

export default function ProductCard({
  name,
  price,
  oldPrice,
  image,
  discount,
  weight,
  time,
}) {
  const [qty, setQty] = useState(0);

  return (
    <div className="card">
      {/* Image Section */}
      <div className="card-image">
        <img src={image} alt={name} loading="lazy" />

        {discount && (
          <span className="badge">{discount}% OFF</span>
        )}
      </div>

      {/* Delivery Time */}
      <div className="time">⏱ {time}</div>

      {/* Product Info */}
      <div className="name">{name}</div>
      <div className="weight">{weight}</div>

      {/* Price + Button */}
      <div className="bottom">
        <div className="price-section">
          <span className="price">₹{price}</span>
          {oldPrice && (
            <span className="old-price">₹{oldPrice}</span>
          )}
        </div>

        {/* Add / Quantity */}
        {qty === 0 ? (
          <button className="add-btn" onClick={() => setQty(1)}>
            ADD
          </button>
        ) : (
          <div className="qty-box">
            <button onClick={() => setQty(qty - 1)}>-</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>
        )}
      </div>

      {/* Optional */}
      <div className="options">2 options</div>
    </div>
  );
}