import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import cheaf3 from '../assets/cheaf3.png';
import cheaf6 from '../assets/cheaf6.png';
import cheaf2 from '../assets/cheaf2.png';
import chiken from '../assets/chiken.png';

const articles = [
  {
    id: 1,
    date: "Date: 25 June 2023",
    title: "Opening a new restaurant",
    desc: "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized.",
    img: cheaf6,
    active: true
  },
  {
    id: 2,
    date: "Date: 25 June 2023",
    title: "Opening a new restaurant",
    desc: "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized.",
    img: cheaf3,
    active: false
  },
  {
    id: 3,
    date: "Date: 25 June 2023",
    title: "Opening a new restaurant",
    desc: "On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized.",
    img: cheaf2,
    active: false
  }
];

const RecentArticles = () => {
  return (
    <section className="py-24 bg-white relative overflow-visible">
      <div className="container mx-auto px-4">

        <div className="text-center mb-16">
          <p className="text-[#78B833] font-bold italic mb-2">Our Latest Foods Blogs</p>
          <h2 className="text-4xl md:text-5xl font-black text-[#333333] uppercase italic">Recent Articles</h2>
        </div>

        {/* কার্ডগুলো লুপ করে বসানো হয়েছে */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {articles.map((item) => (
            <div
              key={item.id}
              className={`rounded-[30px] overflow-hidden shadow-xl transition-all duration-300 ${
                item.active ? 'bg-[#78B833] text-white' : 'bg-white text-gray-700'
              }`}
            >
              {/* ইমেজ সেকশন */}
              <div className="h-64 w-full overflow-hidden">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
              </div>

              {/* টেক্সট সেকশন */}
              <div className="p-8">
                <p className={`text-xs mb-3 ${item.active ? 'text-white' : 'text-[#78B833]'} font-bold`}>
                  {item.date}
                </p>
                <h3 className={`text-xl font-bold mb-4 uppercase italic ${item.active ? 'text-white' : 'text-[#333333]'}`}>
                  {item.title}
                </h3>
                <p className={`text-sm mb-6 ${item.active ? 'text-white/90' : 'text-gray-500'}`}>
                  {item.desc}
                </p>
                <button className="flex items-center gap-2 font-bold uppercase text-sm group">
                  Read More <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ডেকোরেশন ইমেজ */}
      {/* ডান পাশের নিচের ডেকোরেশন ইমেজ (ছোট এবং গোল) */}
{/* ডান পাশের নিচের ডেকোরেশন ইমেজ (ছোট এবং গোল) */}
<div className="absolute -right-16 -bottom-32 z-0 hidden lg:block pointer-events-none">
  <div className="w-[180px] h-[180px] lg:w-[250px] lg:h-[250px] rounded-full border-[12px] border-white shadow-2xl overflow-hidden flex items-center justify-center bg-white">
    <img
      src={chiken}
      alt="Figma Decor"
      className="w-full h-full object-cover rounded-full"
    />
  </div>
</div>
    </section>
  );
};

export default RecentArticles;
