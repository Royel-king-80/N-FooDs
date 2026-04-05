import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

// ১. এরর এড়াতে সরাসরি অনলাইন ইউআরএল ব্যবহার করছি।
// পরে আপনার কম্পিউটারে ছবি থাকলে সেটা ইম্পোর্ট করে footerBg ভেরিয়েবলে বসিয়ে দেবেন।
const footerBg = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop";

const Footer = () => {
  return (
    <footer
      className="relative text-white py-20 bg-cover bg-fixed bg-center"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      {/* ২. ফিগমা স্টাইল ওভারলে: স্ক্রিনশটের মতো ডার্ক লুক দেওয়ার জন্য */}
      <div className="absolute inset-0 bg-black/85"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* লোগো ও সোশ্যাল */}
          <div className="col-span-1">
            <h2 className="text-3xl font-black italic mb-6 uppercase tracking-tighter">
              N<span className="text-[#78B833]">foods</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 pr-4">
              Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical.
            </p>
            <div className="flex gap-3">
              {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, index) => (
                <a key={index} href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#78B833] hover:border-[#78B833] transition-all duration-300">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* আওয়ার মেনু */}
          <div>
            <h3 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-10 after:h-[2px] after:bg-[#78B833]">Our Menu</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              {['Burgers', 'Desserts', 'Pizza', 'Pasta', 'Cold Drinks'].map(item => (
                <li key={item}><a href="#" className="hover:text-[#78B833] transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* দরকারি লিঙ্ক */}
          <div>
            <h3 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-10 after:h-[2px] after:bg-[#78B833]">Use Links</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              {['About Us', 'Menu', 'Testimonial', 'Blog', 'Contact Us'].map(link => (
                <li key={link}><a href="#" className="hover:text-[#78B833] transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* নিউজলেটার */}
          <div>
            <h3 className="text-xl font-bold mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-10 after:h-[2px] after:bg-[#78B833]">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-6 font-medium">Subscribe our newsletter</p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-white/5 border border-white/10 py-3 px-4 rounded-md focus:outline-none focus:ring-1 focus:ring-[#78B833] text-sm"
              />
              <button className="w-full bg-[#78B833] text-white font-bold py-3 rounded-md hover:bg-[#68a32a] transition-all uppercase text-xs tracking-widest">
                Subscribe Now
              </button>
            </div>
          </div>

        </div>

        {/* কপিরাইট */}
        <div className="border-t border-white/5 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs">
          <p>All Rights Reserved 2026 © N-foods Template</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
