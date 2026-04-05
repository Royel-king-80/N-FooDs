
const Navbar = () => {
  return (
    <div className="w-full font-sans">

      {/* ১. মেইন গ্রিন হেডার (Logo, Search, Icons) */}
      <header className="bg-[#78B833] py-3 px-4 md:px-10 flex items-center justify-between shadow-md">

        {/* Logo */}
        <div className="flex items-center cursor-pointer">
          <h1 className="text-white text-2xl font-bold tracking-tight">Nfoods</h1>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl mx-8 hidden md:block">
          <div className="relative flex items-center bg-white rounded-full p-1">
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

        {/* Action Icons */}
        <div className="flex items-center space-x-6 text-white">
          <div className="flex flex-col items-center cursor-pointer group">
            <div className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-white text-[#78B833] text-[10px] font-bold px-1 rounded-full">0</span>
            </div>
            <span className="text-[10px] uppercase font-medium mt-1">Wishlist</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer group">
            <div className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-1 -right-1 bg-white text-[#78B833] text-[10px] font-bold px-1 rounded-full">0</span>
            </div>
            <span className="text-[10px] uppercase font-medium mt-1">Cart</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer group">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-[10px] uppercase font-medium mt-1">My Profile</span>
          </div>
        </div>
      </header>

      {/* ২. হোয়াইট সাব-হেডার (Categories, Menu, Phone) */}
      <div className="bg-white border-b border-gray-100 py-3 px-4 md:px-10 flex items-center justify-between">

        {/* Categories Dropdown */}
        <button className="flex items-center bg-[#78B833] text-white px-5 py-2 rounded-md font-medium text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          All Categories
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Menu Links */}
        <nav className="hidden lg:flex space-x-8 text-gray-700 font-semibold text-sm">
          <a href="#" className="text-[#78B833]">Home</a>
          <a href="#" className="hover:text-[#78B833]">Elements</a>
          <a href="#" className="hover:text-[#78B833]">Shop</a>
          <a href="#" className="hover:text-[#78B833]">About us</a>
          <a href="#" className="hover:text-[#78B833]">Blog</a>
          <a href="#" className="hover:text-[#78B833]">Contact</a>
        </nav>

        {/* Phone Number Box */}
        <div className="flex items-center bg-[#78B833] text-white px-5 py-2 rounded-full font-bold text-sm shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
          +012 345 678 023
        </div>

      </div>
    </div>
  );
};

export default Navbar;
