import React from "react";
import data from "./categories.json";
import "./Category.css";

export default function Category() {
  return (
    <div className="category-container">
      {data.map((section, index) => (
        <div key={index} className="category-section">
          <h2>{section.title}</h2>

          <div className="category-grid">
            {section.items.map((item, i) => (
              <div key={i} className="category-card">
                <div className="image-box">
                  <img src={item.image} alt={item.name} />
                </div>
                <p>{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}