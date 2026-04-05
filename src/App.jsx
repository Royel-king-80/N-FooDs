import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import FooDmenu from "./Components/FooDmenu";
import FResProduct from "./Components/FReshProduct";
import ExpertChefs from "./Components/ExpertChefs";
import Testimonial from "./Components/Testimonial";
import ExperienceBanner from "./Components/ExperienceBanner";
import RecentArticles from  "./Components/RecentArticles";
import FoodsGallery from "./Components/FoodsGallery";
import Footer from "./Components/Footer";

const App = () => {
  return (
    <div className="min-h-screen w-full flex flex-col gap-32">
      <Navbar />
      <Hero />
      <FooDmenu />
     <FResProduct/>
     <ExpertChefs/>
     <Testimonial/>
     <ExperienceBanner/>
     <RecentArticles/>
     <FoodsGallery/>
     <Footer/>
    </div>
  );
};

export default App;
