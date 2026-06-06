import React from "react";
import data from "./Candies.json";
import "./ProductSection.css";

export default function ProductRow() {
  return (
    <div className="section">
      <div className="section-header">
        <h2>{data.title}</h2>
        <span className="see-all">see all</span>
      </div>

      <div className="product-row">
        {data.products.map((item) => (
          <div className="card" key={item.id}>
            
            {/* ✅ Offer Badge Added */}
            {item.discount && (
              <div className="offer-badge">
                {item.discount}% OFF
              </div>
            )}

            <img src={item.image} alt={item.name} />

            <div className="time">{item.time}</div>

            <h4>{item.name}</h4>
            <p className="qty">{item.qty}</p>

            <div className="price-row">
              <div>
                <span className="price">₹{item.price}</span>
                {item.oldPrice && (
                  <span className="old">₹{item.oldPrice}</span>
                )}
              </div>

              <button className="add-btn">ADD</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}