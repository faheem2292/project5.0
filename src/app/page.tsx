"use client";
import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Offer Bar */}
      <div className="bg-[#0b9b8a] text-white text-center py-2 text-sm">
        🎉 Free Shipping on Orders Over $50 🎉
      </div>

      {/* Navbar */}
      <header className="bg-[#031c21] border-b border-gray-700">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <h1 className="text-2xl font-bold text-[#315098]">MegaMart</h1>

          {/* Search */}
          <div className="hidden md:flex flex-1 mx-6 ">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full border border-gray-600 bg-gray-800 text-gray-200 rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-[#0b9b8a] text-white px-4 py-2 rounded-r-lg hover:bg-[#0a8a7a] transition-colors">
              🔍
            </button>
          </div>

          {/* Cart */}
          <button className="flex items-center gap-2 px-4 py-2 bg-[#0b9b8a] text-white rounded-lg hover:bg-[#0a8a7a] transition-colors">
            🛒
            <span>Cart (0)</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="bg-cover bg-center text-center py-20"
        style={{ backgroundImage: "url('https://via.placeholder.com/1200x400')" }}
      >
        <h2 className="text-4xl font-bold text-white drop-shadow-md mb-4">
          End of Season Sale
        </h2>
        <p className="text-lg text-white mb-6">Up to 50% Off on Selected Items</p>
        <button className="px-6 py-3 bg-[#374a75] text-white rounded-lg hover:bg-blue-700">
          Shop Now
        </button>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-6 py-12">
        <h3 className="text-2xl font-semibold mb-8 text-center">Shop by Category</h3>
        <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
          <div className="bg-[#052e35] p-6 shadow-md rounded-lg text-center text-[30px] font-bold hover:bg-[#063a44] cursor-pointer transition-colors">
           <h4 className="font-semibold">Clothing</h4>
          </div>
          <div className="bg-[#052e35] p-6 shadow-md rounded-lg text-center text-[30px] font-bold hover:bg-[#063a44] cursor-pointer transition-colors">
            
            <h4 className="font-semibold">Electronics</h4>
          </div>
          <div className="bg-[#052e35] p-6 shadow-md rounded-lg text-center text-[30px] font-bold hover:bg-[#063a44] cursor-pointer transition-colors">
           
            <h4 className="font-semibold">Home</h4>
          </div>
          <div className="bg-[#052e35] p-6 shadow-md rounded-lg text-center text-[30px] font-bold hover:bg-[#063a44] cursor-pointer transition-colors">
            
            <h4 className="font-semibold">Beauty</h4>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <main className="flex-1 container mx-auto px-6 py-12">
        <h3 className="text-2xl font-semibold mb-8 text-center">Popular Products</h3>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {/* Product Card */}
          {[
            <>
              <img src="Gemini_Generated_Image_4dzl44dzl44dzl44.png" alt="smartphone" />
            </>,
            <>
              <img src="Gemini_Generated_Image_d69yu4d69yu4d69y.png" alt="Headphones" />
            </>,
            <>
              <img src="Gemini_Generated_Image_kzw54lkzw54lkzw5.png" alt="Backpack" />
            </>,
            <>
              <img src="Gemini_Generated_Image_n9h3ein9h3ein9h3.png" alt="Sneakers" />
            </>
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[#052e35] rounded-lg shadow-md p-4 flex flex-col items-center hover:bg-[#063a44] transition-colors"
            >
              <h4 className="text-lg font-semibold mb-2">{item}</h4>
              <p className="text-gray-400 mb-2">${(i + 1) * 49}.99</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-200 text-center py-6">
        <p>© 2025 MegaMart. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
