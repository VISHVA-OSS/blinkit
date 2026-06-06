// Footer.jsx
import React, { useState } from "react";
import "./Footer.css";

// ✅ Import Categories Component
import Categories from "./Categories";

// ✅ React Router
import { useNavigate } from "react-router-dom";

export default function Footer() {

  // ✅ State for showing Categories component
  const [showCategories, setShowCategories] = useState(false);

  // ✅ Navigation
  const navigate = useNavigate();

  return (
    <>
      <div className="footer">

        {/* LEFT - Useful Links */}
        <div className="footer-left">
          <h3>Useful Links</h3>

          <div className="links-grid">
            <ul>
              <li>Blog</li>
              <li>Privacy</li>
              <li>Terms</li>
              <li>FAQs</li>
              <li>Security</li>
              <li>Contact</li>
            </ul>

            <ul>
              <li>Partner</li>
              <li>Franchise</li>
              <li>Seller</li>
              <li>Warehouse</li>
              <li>Deliver</li>
              <li>Resources</li>
            </ul>

            <ul>
              <li>Recipes</li>
              <li>Bistro</li>
              <li>District</li>
              <li>Blinkit Ambulance</li>
            </ul>
          </div>
        </div>

        {/* RIGHT - Categories */}
        <div className="footer-right">

          <div className="category-header">
            <h3>Categories</h3>

            {/* ✅ Navigate to Categories Page */}
            <span
              className="see-all"
              onClick={() => navigate("/categories")}
            >
              see all
            </span>
          </div>

          <div className="category-grid">
            <ul>
              <li>Vegetables & Fruits</li>
              <li>Cold Drinks & Juices</li>
              <li>Bakery & Biscuits</li>
              <li>Dry Fruits, Masala & Oil</li>
              <li>Paan Corner</li>
              <li>Pharma & Wellness</li>
              <li>Personal Care</li>
              <li>Magazines</li>
              <li>Electronics & Electricals</li>
              <li>Toys & Games</li>
              <li>Rakhi Gifts</li>
            </ul>

            <ul>
              <li>Dairy & Breakfast</li>
              <li>Instant & Frozen Food</li>
              <li>Sweet Tooth</li>
              <li>Sauces & Spreads</li>
              <li>Organic & Premium</li>
              <li>Cleaning Essentials</li>
              <li>Pet Care</li>
              <li>Kitchen & Dining</li>
              <li>Stationery Needs</li>
              <li>Print Store</li>
            </ul>

            <ul>
              <li>Munchies</li>
              <li>Tea, Coffee & Milk Drinks</li>
              <li>Atta, Rice & Dal</li>
              <li>Chicken, Meat & Fish</li>
              <li>Baby Care</li>
              <li>Home Furnishing & Decor</li>
              <li>Beauty & Cosmetics</li>
              <li>Fashion & Accessories</li>
              <li>Books</li>
              <li>E-Gift Cards</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ✅ Old Component Render */}
      {showCategories && <Categories />}
    </>
  );
}