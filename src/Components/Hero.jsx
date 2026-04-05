import React from 'react';
// ১. এখানে আমরা heroVeg2 নামে ইম্পোর্ট করছি
import heroVeg2 from "../assets/vegitable2.png";

const Hero = () => {
  return (
    <section className="relative bg-white overflow-hidden pt-0 lg:-mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:pt-40 pt-16">

          {/* টেক্সট সাইড */}
          <div className="lg:w-1/2">
             <h1 className="text-5xl lg:text-7xl font-black text-[#333] leading-[1.1]">
               Welcome to Our <br />
               <span className="text-[#78B833]">Tasty Foods</span>
             </h1>
             <p className="text-gray-600 mt-6 text-lg leading-relaxed max-w-lg">
               It is a long established fact that a reader will be distracted by the readable content.
             </p>
             <button className="mt-8 bg-[#78B833] text-white px-10 py-4 rounded-full font-bold hover:bg-[#669c2b] shadow-lg shadow-green-100 transition-all hover:scale-105 active:scale-95">
               Order Now
             </button>
          </div>

          {/* ইমেজ সাইড */}
          <div className="lg:w-1/2 relative">
             <img
               src={heroVeg2} // ২. এখানেও নাম 'heroVeg2' হতে হবে
               className="w-full h-auto rounded-[40px] shadow-2xl transform hover:scale-[1.02] transition-transform duration-500"
               alt="Fresh Vegetables"
             />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
