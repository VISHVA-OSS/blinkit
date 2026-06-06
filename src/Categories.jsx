// Categories.jsx
import React from "react";
import "./Categories.css";

// ✅ Import JSON
import categories from "./categories1.json";

export default function Categories() {
  return (
    <div className="categories-wrapper">
      <h1 className="main-heading">Categories</h1>

      {categories.map((category, index) => (
        <div className="category-section" key={index}>
          <h2>{category.title}</h2>

          <div className="category-grid">

            {/* Left Column */}
            <div className="category-column">
              {category.left.map((item, i) => (
                <p key={i}>{item}</p>
              ))}
            </div>

            {/* Right Column */}
            <div className="category-column">
              {category.right.map((item, i) => (
                <p key={i}>{item}</p>
              ))}
            </div>

          </div>
        </div>
      ))}
    </div>
  );
}