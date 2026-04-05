import React from 'react';
import { FaStar, FaQuoteRight } from 'react-icons/fa';
import id2 from '../assets/id2.png';
import id3 from "../assets/id2.png";
import Plate from '../assets/plate.png';

const testimonials = [
  {
    id: 1,
    name: "Wilson grin",
    role: "Manager",
    rating: 4.0,
    feedback: "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized.",
    img: id2
  },
  {
    id: 2,
    name: "Elon Watson",
    role: "Manager",
    rating: 4.0,
    feedback: "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized.",
    img: id2,
    active: true
  },
  {
    id: 3,
    name: "Denial fred",
    role: "Manager",
    rating: 4.0,
    feedback: "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized.",
    img: id3
  }
];

const Testimonial = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden font-sans">

      {/* বাম পাশের সেই বড় খাবারের প্লেট */}
      {/* বাম পাশের বড় খাবারের প্লেট */}
<div className="absolute left-[-150px] md:left-[-100px] top-1/2 -translate-y-1/2 hidden xl:block pointer-events-none z-0">
  <img
    src={Plate}
    alt="Plate"
    className="w-[450px] h-[450px] object-cover rounded-full drop-shadow-2xl"
  />
</div>

      <div className="container mx-auto px-4 relative z-10">

        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[#78B833] font-semibold text-xl italic mb-1">Testimonial</p>
          {/* ফিগমার মতো মোটা এবং বাঁকা ফন্ট */}
          <h2 className="text-5xl font-[900] text-[#2D2D2D] uppercase italic tracking-tighter">
            Customers Feedback
          </h2>
        </div>

        {/* Feedback Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className={`p-10 rounded-[40px] transition-all duration-500 shadow-2xl ${
                item.active
                ? 'bg-[#78B833] text-white shadow-[#78b83344] scale-105'
                : 'bg-white text-[#646464] shadow-gray-100'
              }`}
            >
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                  {/* গোল ইউজার ইমেজ */}
                  <div className="w-16 h-16 rounded-full border-2 border-white overflow-hidden shadow-sm">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className={`text-xl font-bold ${item.active ? 'text-white' : 'text-[#2D2D2D]'}`}>{item.name}</h4>
                    <p className={`text-sm ${item.active ? 'text-green-50' : 'text-gray-400'}`}>{item.role}</p>
                    {/* স্টার রেটিং */}
                    <div className="flex text-orange-400 text-xs mt-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className={i < item.rating ? 'fill-current' : 'opacity-30'} />
                      ))}
                      <span className={`ml-2 font-bold ${item.active ? 'text-white' : 'text-gray-400'}`}>{item.rating.toFixed(1)}</span>
                    </div>
                  </div>
                </div>
                {/* কোটেশন আইকন */}
                <FaQuoteRight className={`text-6xl ${item.active ? 'text-white/20' : 'text-[#78B833]/10'}`} />
              </div>

              <p className="text-base leading-relaxed italic font-medium">
                "{item.feedback}"
              </p>
            </div>
          ))}
        </div>

        {/* স্লাইডার বাটন (Arrows) */}
        <div className="flex justify-center gap-4 mt-16">
          <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-[#78B833] hover:text-white hover:border-[#78B833] transition-all">←</button>
          <button className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-[#78B833] hover:text-white hover:border-[#78B833] transition-all">→</button>
        </div>

      </div>
    </section>
  );
};

export default Testimonial;
