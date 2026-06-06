import React, { useState } from "react";
import "./style.css";
import data from "./products1.json";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("Milk");

  const { categories, products } = data;

  return (
    <div className="container">
      {/* LEFT SIDEBAR */}
      <div className="sidebar">
        {categories.map((item) => (
          <div
            key={item.id}
            className={`category-card ${
              selectedCategory === item.name ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(item.name)}
          >
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
      </div>

      {/* RIGHT PRODUCTS */}
      <div className="products-section">
        <div className="products-grid">
          {products[selectedCategory]?.map((item) => (
            <div className="product-card" key={item.id}>
              <img
                src={item.image}
                alt={item.name}
                className="product-image"
              />

              <div className="delivery">⏱ 21 MINS</div>

              <h3>{item.name}</h3>

              <p className="qty">{item.qty}</p>

              <div className="bottom-row">
                <span className="price">₹{item.price}</span>

                <button>ADD</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}