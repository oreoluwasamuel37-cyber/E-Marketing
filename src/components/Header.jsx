import React, { useState } from "react";
import { useCart } from "../hooks/useCart";
import { ShoppingCart, User, HelpCircle, Search, Star, ChevronDown } from "lucide-react";

export default function Header({ onOpenCart, onSearch }) {
  const { totalItems } = useCart();
  const [searchInput, setSearchInput] = useState("");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchInput);
    }
  };

  return (
    <div className="w-full bg-white shadow-jumia">
      {/* Top Ribbon */}
      <div className="bg-[#f1f1f2] border-b border-[#e5e5e5] hidden sm:block">
        <div className="max-w-[1184px] mx-auto px-4 h-7 flex items-center justify-between text-[11px] font-medium text-[#75757a]">
          <div className="flex items-center gap-1 hover:text-primary-orange cursor-pointer">
            <Star className="w-3.5 h-3.5 fill-primary-orange text-primary-orange" />
            <span>Sell on shop-smart</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-primary-orange cursor-pointer font-bold text-black">shop-smart <span className="text-primary-orange">PAY</span></span>
            <span className="hover:text-primary-orange cursor-pointer">shop-smart Delivery</span>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <header className="max-w-[1184px] mx-auto px-4 py-4 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-1 shrink-0 cursor-pointer" onClick={() => { setSearchInput(""); onSearch(""); }}>
          <span className="text-2xl font-black tracking-tight text-black flex items-center">
            shop<span className="text-primary-orange flex items-center">-smart<span className="w-2.5 h-2.5 rounded-full bg-primary-orange ml-0.5 inline-block"></span></span>
          </span>
        </div>

        {/* Search Bar - Jumia Style */}
        <form onSubmit={handleSearchSubmit} className="flex-1 max-w-[650px] flex items-center border border-[#a3a3a3] rounded-md overflow-hidden focus-within:border-primary-orange transition-colors">
          <div className="relative flex-1 bg-white flex items-center">
            <Search className="w-4.5 h-4.5 text-[#75757a] absolute left-3" />
            <input
              type="text"
              placeholder="Search products, brands and categories"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-3 py-2 text-sm text-[#3e3e3f] placeholder-[#75757a] bg-transparent border-none outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-primary-orange hover:bg-primary-orange-hover text-white text-xs font-black uppercase tracking-wider px-6 py-3 cursor-pointer transition-colors"
          >
            Search
          </button>
        </form>

        {/* Right Menu Links */}
        <div className="flex items-center gap-6 shrink-0 text-sm font-bold text-[#3e3e3f]">
          {/* Account Dropdown */}
          <div className="flex items-center gap-1.5 hover:text-primary-orange cursor-pointer py-2 group relative">
            <User className="w-5 h-5" />
            <span className="hidden md:inline">Account</span>
            <ChevronDown className="w-4 h-4 text-[#75757a]" />
            
            {/* Hover dropdown list */}
            <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-[#eaeaea] rounded-md shadow-lg hidden group-hover:block z-50 text-xs font-medium text-[#3e3e3f] p-1">
              <div className="px-4 py-2 border-b border-[#ededed] font-bold text-center">
                <button className="w-full bg-primary-orange text-white py-2 rounded font-black uppercase text-[10px]">Sign In</button>
              </div>
              <a href="#" className="block px-4 py-2 hover:bg-[#f1f1f2]">My Account</a>
              <a href="#" className="block px-4 py-2 hover:bg-[#f1f1f2]">Orders</a>
              <a href="#" className="block px-4 py-2 hover:bg-[#f1f1f2]">Saved Items</a>
            </div>
          </div>

          {/* Help Dropdown */}
          <div className="flex items-center gap-1.5 hover:text-primary-orange cursor-pointer py-2 group relative">
            <HelpCircle className="w-5 h-5" />
            <span className="hidden md:inline">Help</span>
            <ChevronDown className="w-4 h-4 text-[#75757a]" />

            <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-[#eaeaea] rounded-md shadow-lg hidden group-hover:block z-50 text-xs font-medium text-[#3e3e3f] p-1">
              <a href="#" className="block px-4 py-2 hover:bg-[#f1f1f2]">Help Center</a>
              <a href="#" className="block px-4 py-2 hover:bg-[#f1f1f2]">Place & Track Order</a>
              <a href="#" className="block px-4 py-2 hover:bg-[#f1f1f2]">Cancel an Order</a>
              <a href="#" className="block px-4 py-2 hover:bg-[#f1f1f2]">Returns & Refunds</a>
            </div>
          </div>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 hover:text-primary-orange transition-colors cursor-pointer relative"
          >
            <div className="relative">
              <ShoppingCart className="w-5 h-5 text-black" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-4.5 h-4.5 px-1 flex items-center justify-center text-[9px] font-black text-white bg-primary-orange rounded-full shadow-sm">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="hidden sm:inline">Cart</span>
          </button>
        </div>
      </header>
    </div>
  );
}
