import React from 'react';
import foodplate from '../assets/foodplate.png';

const ExperienceBanner = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">

        {/* মেইন ব্যানার কার্ড - 'flex-row' এবং 'justify-between' বাটনকে ডানে সরাবে */}
        <div className="relative bg-[#333333] rounded-[40px] flex flex-col md:flex-row items-center justify-between min-h-[300px] lg:ml-32 pr-10 lg:pr-20 shadow-2xl">

          {/* বাম পাশের প্লেট - অর্ধেক বাইরে */}
          <div className="absolute -left-20 lg:-left-40 top-1/2 -translate-y-1/2 z-20">
            <div className="w-[280px] h-[280px] lg:w-[450px] lg:h-[450px] bg-white rounded-full border-[15px] border-white/10 shadow-2xl overflow-hidden flex items-center justify-center">
              <img
                src={foodplate}
                alt="Food Plate"
                className="w-[92%] h-[92%] object-cover rounded-full"
              />
            </div>
          </div>

          {/* টেক্সট কন্টেন্ট এরিয়া - 'md:ml-[250px]' প্লেট থেকে জায়গা খালি করবে */}
          <div className="md:ml-[250px] lg:ml-[350px] py-12 text-white text-left max-w-xl">
            <h2 className="text-3xl lg:text-5xl font-black italic uppercase leading-tight mb-4 tracking-tighter">
              We Have 20+ Year Experience.<br/> Better Quality Results
            </h2>
            <p className="text-gray-400 italic text-sm lg:text-base opacity-80">
              On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized.
            </p>
          </div>

          {/* বাটন - এটি এখন নিজে থেকেই ব্যানারের ডান দিকে থাকবে */}
          <div className="pb-10 md:pb-0">
            <button className="bg-white text-[#78B833] font-black py-4 px-10 rounded-full uppercase text-sm tracking-widest hover:bg-[#78B833] hover:text-white transition-all shadow-xl whitespace-nowrap">
              Contact Us
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ExperienceBanner;
