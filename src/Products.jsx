import React from "react";
import ProductCard from "./ProductCard";
import "./Products.css";
import data from "./db.json";

export default function Products() {
  return (
    <div className="grid">
      {data.map((item) => (
        <ProductCard key={item.id} {...item} />
      ))}
    </div>
  );
}