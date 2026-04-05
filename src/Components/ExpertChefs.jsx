import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

// ৩ নম্বর ছবির জায়গায় ১ নম্বর ছবিটিই ব্যবহার করছি যাতে এরর না আসে
import chefs1 from '../assets/chefs1.png';
import chefs2 from '../assets/chefs2.png';
import chefs3 from '../assets/chefs1.png'; // chefs3 এর বদলে chefs1 দিন যদি ৩ নম্বর ফাইল না থাকে

const chefs = [
  { id: 1, name: "Alfred Haag", role: "Exclusive Chef", img: chefs1 },
  { id: 2, name: "Deondre Huel", role: "Exclusive Chef", img: chefs2 },
  { id: 3, name: "Alfred Haag", role: "Senior Chef", img: chefs3 },
  { id: 4, name: "Alfred Haag", role: "Exclusive Chef", img: chefs1 },
];

const ExpertChefs = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center">

        {/* Section Header */}
        <div className="mb-16">
          <p className="text-[#78B833] font-medium text-lg italic">Team Member</p>
          <h2 className="text-4xl font-black text-[#2D2D2D] uppercase italic tracking-tight">
            Our Expert Chefs
          </h2>
        </div>

        {/* Chefs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {chefs.map((chef) => (
            <div
              key={chef.id}
              className="group relative bg-white rounded-[30px] pt-16 pb-8 px-6 shadow-sm border border-gray-100 transition-all duration-300 hover:bg-[#78B833] hover:shadow-2xl hover:shadow-green-200"
            >
              {/* Chef Image Container */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-md group-hover:border-[#78B833] transition-colors bg-gray-100">
                  <img src={chef.img} alt={chef.name} className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Text Content */}
              <div className="mt-4 space-y-1">
                <h3 className="text-xl font-bold text-[#2D2D2D] group-hover:text-white transition-colors">
                  {chef.name}
                </h3>
                <p className="text-gray-400 group-hover:text-green-50 transition-colors text-sm">
                  {chef.role}
                </p>
              </div>

              {/* Social Icons */}
              <div className="flex justify-center gap-4 mt-6">
                <SocialIcon Icon={FaFacebookF} />
                <SocialIcon Icon={FaInstagram} />
                <SocialIcon Icon={FaTwitter} />
              </div>

              {/* Read More Button */}
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="text-white font-semibold text-sm flex items-center mx-auto gap-1">
                  Read More <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialIcon = ({ Icon }) => (
  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[#78B833] shadow-sm cursor-pointer hover:scale-110 transition-transform group-hover:bg-white">
    <Icon size={14} />
  </div>
);

export default ExpertChefs;
