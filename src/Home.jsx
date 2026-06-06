// Home.jsx (rename LaptopView to Home)
import React from "react";
import Banner from "./Banner";
import BannerSection from "./BannerSection";
import CategoryGrid from "./CategoryGrid";
import RollingSection from "./RollingSection";
import ProductSection from "./ProductSection";
import CandiesSection from "./CandiesSection";
import Footer from "./Footer";
import BottomFooter from "./BottomFooter";
import Categories from "./Categories";


export default function Home() {
  return (
    <>
      <Banner />
      <BannerSection />
      <CategoryGrid />
      <RollingSection/>
      <ProductSection/>
      <Footer />
      <BottomFooter />
    </>
  );
}