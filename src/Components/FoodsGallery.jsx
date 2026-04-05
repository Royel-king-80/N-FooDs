import React from 'react';
import foodeat from '../assets/foodeat.png'
import foodphone from '../assets/foodphone.png';
import foodtable from "../assets/foodtable.png";
import foodcheaf from '../assets/foodcheaf.png';
import company1 from '../assets/company1.png';
import company3 from '../assets/company3.png';
import company2 from '../assets/company2.png';
import company4 from '../assets/company4.png';
import company5 from '../assets/company5.png';

const FoodsGallery = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">

        {/* সেকশন টাইটেল (উপরে ছোট টেক্সটসহ) */}
        <div className="text-center mb-12">
          <p className="text-[#78B833] font-bold italic mb-1 flex items-center justify-center gap-2">
            Foods Gallery <span className="text-sm">🪄</span>
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-[#333333] italic uppercase">
            Foods Gallery
          </h2>
        </div>

        {/* ১. ইমেজ গ্যালারি গ্রিড */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {[foodeat, foodphone, foodtable, foodcheaf].map((img, index) => (
            <div key={index} className="overflow-hidden rounded-2xl shadow-lg group">
              <img
                src={img}
                alt="Gallery"
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* ২. ট্রাস্টেড কোম্পানি লোগো বার (কালার এবং সাইজ ফিক্সড) */}
        <div className="bg-[#EEF1EC] py-16 px-4 md:px-10 rounded-[50px]">
           <div className="bg-white py-14 px-10 rounded-[40px] flex flex-wrap justify-center md:justify-between items-center gap-12 shadow-sm">
             <img src={company1} alt="Catering" className="h-14 md:h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100" />
             <img src={company3} alt="Brand" className="h-14 md:h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100" />
             <img src={company2} alt="Brand" className="h-14 md:h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100" />
             <img src={company4} alt="GoFood" className="h-14 md:h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100" />
             <img src={company5} alt="Company" className="h-14 md:h-20 w-auto object-contain grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100" />
           </div>
        </div>

      </div>
    </section>
  );
};

export default FoodsGallery;
