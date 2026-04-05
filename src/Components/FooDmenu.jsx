// src/Components/FooDmenu.jsx

import React from "react";
// এক্সটেনশনগুলো .png দিয়ে চেক করে দেখুন
import burgerImg from "../assets/burger.png";
import chickenImg from "../assets/chiken.png";
import noodlesImg from "../assets/noodlse.png";
import pastaImg from "../assets/pasta.png";

const FoodMenu = () => {
  // ২. ইমেজের ভ্যারিয়েবলগুলো এখানে সেট করুন
  const items = [
    { id: 1, name: "Fried Chicken", price: "$120", img: chickenImg },
    { id: 2, name: "Burger", price: "$90", img: burgerImg },
    { id: 3, name: "American Pasta", price: "$100", img: pastaImg },
    { id: 4, name: "Schezwan Noodles", price: "$60", img: noodlesImg }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-10">

        {/* Title */}
        <div className="text-center mb-24">
          <p className="text-[#78B833] font-bold italic">Our Food Menu</p>
          <h2 className="text-4xl font-black text-gray-900 uppercase mt-2">Order Something</h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-24">
          {items.map((item) => (
            <div key={item.id} className="relative group">

              {/* ৩. ভাসমান ইমেজ (Floating Image) */}
              {/* Figma-র মতো দেখানোর জন্য ইমেজকে গোল (rounded-full) করা হয়েছে */}
              <div className="absolute -top-14 left-1/2 -translate-x-1/2 w-40 h-40 z-20">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover rounded-full border-4 border-white shadow-2xl transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* ৪. মেইন কার্ড (Card Container) */}
              <div className="bg-white rounded-[35px] p-8 pt-24 shadow-[0_15px_50px_rgba(0,0,0,0.08)] border border-gray-50 flex flex-col items-start transition-all duration-300 hover:shadow-green-100">

                <p className="text-[#78B833] font-bold text-2xl">{item.price}</p>

                <h3 className="text-xl font-bold text-gray-800 mt-4 mb-2">{item.name}</h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  It is a long established fact that a reader will be distracted.
                </p>

                {/* ৫. অর্ডার বাটন */}
                <button className="flex items-center gap-2 text-[#78B833] font-bold text-xs border-2 border-[#78B833] px-6 py-2 rounded-full transition-all hover:bg-[#78B833] hover:text-white">
                  Order Now
                  <span className="bg-[#78B833] text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] group-hover:bg-white group-hover:text-[#78B833]">
                    →
                  </span>
                </button>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FoodMenu;
