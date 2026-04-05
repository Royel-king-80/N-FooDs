import React from 'react';
import vegitable2 from '../assets/vegitable2.png';

const FreshProducts = () => {
  return (
    /* ১. এখানে 'w-full' এবং ব্যাকগ্রাউন্ড কালারটি একদম বাইরের ট্যাগ-এ দেওয়া হয়েছে */
    <section className="w-full bg-[#F9FBF6] py-16 md:py-24">


      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-10 md:gap-20">


        <div className="w-full md:w-1/2 relative flex justify-center items-center">

          <div className="absolute w-[115%] h-[115%] border-[1px] border-[#78B833] rounded-full opacity-10 pointer-events-none"></div>

          <img
            src={vegitable2}
            alt="Fresh Vegetables"
            className="w-full max-w-[580px] rounded-3xl h-auto z-10 relative mix-blend-multiply drop-shadow-xl"
          />
        </div>


        <div className="w-full md:w-1/2 space-y-12">

          <div className="space-y-4">
            <h2 className="text-5xl font-black text-[#78B833] uppercase italic tracking-tighter">
              Fresh Fried chicken
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
              It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-5xl font-black text-[#78B833] uppercase italic tracking-tighter">
              Fresh Buffalo Burger
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed max-w-lg">
              It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
            </p>
          </div>

          <button className="bg-[#78B833] text-white px-12 py-4 rounded-full font-bold text-xl hover:bg-green-700 transition shadow-lg shadow-green-100 transform hover:scale-105">
            Order Now
          </button>
        </div>

      </div>
    </section>
  );
};

export default FreshProducts;
