import React from 'react';

const Header = () => {
  return (
    <header className="bg-[#78B833] py-3 px-4 md:px-10 flex items-center justify-between shadow-md w-full">

      {/* ১. Logo */}
      <div className="flex items-center space-x-2 cursor-pointer">
        <h1 className="text-white text-2xl font-bold tracking-tight italic">Nfoods</h1>
      </div>

      {/* ২. Search Bar (Middle) */}
      <div className="flex-1 max-w-xl mx-8 hidden md:block">
        <div className="relative flex items-center bg-white rounded-full p-1 shadow-inner">
          <input
            type="text"
            placeholder="Search your product"
            className="w-full pl-5 pr-4 py-2 rounded-full text-gray-600 focus:outline-none text-sm bg-transparent"
          />
          <button className="bg-[#78B833] hover:bg-green-700 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all">
            Search
          </button>
        </div>
      </div>

      {/* ৩. Action Icons (Right Side) */}
      <div className="flex items-center space-x-6 text-white">
        {/* Wishlist */}
        <div className="flex flex-col items-center cursor-pointer group">
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="absolute -top-1 -right-1 bg-white text-[#78B833] text-[10px] font-bold px-1.5 rounded-full shadow-sm">0</span>
          </div>
          <span className="text-[10px] uppercase font-bold mt-1 tracking-wider">Wishlist</span>
        </div>

        {/* Cart */}
        <div className="flex flex-col items-center cursor-pointer group border-l border-green-400 pl-4">
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="absolute -top-1 -right-1 bg-white text-[#78B833] text-[10px] font-bold px-1.5 rounded-full shadow-sm">0</span>
          </div>
          <span className="text-[10px] uppercase font-bold mt-1 tracking-wider">Cart</span>
        </div>

        {/* My Profile */}
        <div className="flex flex-col items-center cursor-pointer group border-l border-green-400 pl-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span className="text-[10px] uppercase font-bold mt-1 tracking-wider">My Profile</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
