import React from "react";
import "./CategoryCard.css";

export default function CategoryCard({ name, image, onClick }) {
  return (
    <div className="category-card" onClick={onClick}>
      <div className="category-image-wrapper">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="category-image"
        />
      </div>

      <p className="category-name">{name}</p>
    </div>
  );
}