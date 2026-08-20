import React, { useState, useEffect, useMemo } from "react";
import { PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "./ProductCard";
import { SlidersHorizontal, ArrowUpDown, X, Sparkles, Flame, Clock } from "lucide-react";
import { formatCurrency } from "../utils/format";

export default function ProductCatalog({ selectedCategory, onSelectCategory, onOpenQuickView, searchQuery, onClearSearch }) {
  const [maxPrice, setMaxPrice] = useState(1200000); // Max product price is 836,080
  const [sortBy, setSortBy] = useState("featured"); // 'featured' | 'price-low' | 'price-high' | 'rating'
  
  // Ticking countdown state for Jumia-style Flash Sales (e.g. 04h : 42m : 17s)
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 42, seconds: 17 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let h = prev.hours;
        let m = prev.minutes;
        let s = prev.seconds - 1;

        if (s < 0) {
          s = 59;
          m -= 1;
        }
        if (m < 0) {
          m = 59;
          h -= 1;
        }
        if (h < 0) {
          // Reset countdown loop (e.g. to 6 hours)
          h = 5;
          m = 59;
          s = 59;
        }
        return { hours: h, minutes: m, seconds: s };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (num) => String(num).padStart(2, "0");

  const handleResetFilters = () => {
    setMaxPrice(1200000);
    setSortBy("featured");
    if (onClearSearch) onClearSearch();
  };

  // Filter & Sort calculation
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Search query
    if (searchQuery && searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Category
    if (selectedCategory && selectedCategory !== "All Categories" && selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Max Price
    result = result.filter((p) => p.price <= maxPrice);

    // Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [searchQuery, selectedCategory, maxPrice, sortBy]);

  // Flash Sale products
  const flashSaleProducts = useMemo(() => {
    return PRODUCTS.filter((p) => p.flashSale);
  }, []);

  const hasActiveFilters = useMemo(() => {
    return searchQuery !== "" || maxPrice < 1200000 || sortBy !== "featured";
  }, [searchQuery, maxPrice, sortBy]);

  return (
    <div id="catalog-section" className="max-w-[1184px] mx-auto px-4 py-6">
      
      {/* ================= SECTION 1: FLASH SALES ROW (Only shown on "All Categories" and no active text searches) ================= */}
      {(!selectedCategory || selectedCategory === "All Categories") && !searchQuery && (
        <div className="bg-white rounded-md shadow-jumia border border-[#ededed] overflow-hidden mb-6">
          {/* Jumia Flash Sale Red Header */}
          <div className="bg-[#e61622] px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-4 text-white">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 fill-white text-white animate-pulse" />
              <h2 className="text-sm md:text-base font-black uppercase tracking-wider m-0">Flash Sales</h2>
            </div>
            
            {/* Live Ticking Countdown */}
            <div className="flex items-center gap-2 text-xs font-black">
              <Clock className="w-4 h-4" />
              <span className="uppercase tracking-widest text-[10px] opacity-90">Time Left:</span>
              <div className="flex items-center gap-1 font-mono text-sm">
                <span className="bg-black/25 px-1.5 py-0.5 rounded">{formatTime(timeLeft.hours)}h</span>
                <span>:</span>
                <span className="bg-black/25 px-1.5 py-0.5 rounded">{formatTime(timeLeft.minutes)}m</span>
                <span>:</span>
                <span className="bg-black/25 px-1.5 py-0.5 rounded">{formatTime(timeLeft.seconds)}s</span>
              </div>
            </div>

            <a href="#" className="text-xs font-bold hover:underline">See All &gt;</a>
          </div>

          {/* Flash products grid (horizontal row scroll/wrap) */}
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-[#f8f8f9]">
            {flashSaleProducts.slice(0, 4).map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                onOpenQuickView={onOpenQuickView}
              />
            ))}
          </div>
        </div>
      )}

      {/* ================= MAIN COLLECTION GRID & CONTROLS ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-start">
        
        {/* Sidebar Filters */}
        <aside className="bg-white rounded-md shadow-jumia border border-[#ededed] p-4 lg:sticky lg:top-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#f1f1f2] mb-4">
            <span className="text-xs font-black text-black uppercase flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-primary-orange" /> Filter Settings
            </span>
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="text-[10px] font-black text-primary-orange hover:underline cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {/* Search Query Details */}
          {searchQuery && (
            <div className="mb-4 p-2 bg-[#fcf8f2] rounded border border-orange-100 flex items-center justify-between text-xs text-[#3e3e3f]">
              <span className="truncate">Search: <strong>"{searchQuery}"</strong></span>
              <button onClick={onClearSearch} className="text-[#75757a] hover:text-black"><X className="w-3.5 h-3.5" /></button>
            </div>
          )}

          {/* Categories select dropdown for mobile */}
          <div className="mb-4 lg:hidden">
            <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">Category</label>
            <select
              value={selectedCategory || "All Categories"}
              onChange={(e) => onSelectCategory(e.target.value)}
              className="w-full bg-white border border-[#a3a3a3] rounded px-3 py-2 text-xs outline-none focus:border-primary-orange cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "All Categories" ? "Official Store / All" : cat}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range Filter */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest">Max Price</h4>
              <span className="text-xs font-black text-[#000000]">{formatCurrency(maxPrice)}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="1200000"
              step="5000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary-orange h-1 bg-[#ededed] rounded-lg cursor-pointer appearance-none"
            />
            <div className="flex justify-between text-[9px] text-[#75757a] font-medium mt-1">
              <span>₦5,000</span>
              <span>₦1.2M</span>
            </div>
          </div>

          {/* Sort selection */}
          <div>
            <h4 className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest mb-2">Sort By</h4>
            <div className="space-y-1">
              {[
                { id: "featured", label: "Featured" },
                { id: "price-low", label: "Price: Low to High" },
                { id: "price-high", label: "Price: High to Low" },
                { id: "rating", label: "Top Rated" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setSortBy(opt.id)}
                  className={`w-full text-left px-3 py-2 rounded text-xs font-semibold transition-colors cursor-pointer ${
                    sortBy === opt.id
                      ? "bg-[#feefe2] text-primary-orange"
                      : "text-[#3e3e3f] hover:bg-[#f8f8f9]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Products Grid Content Area */}
        <main className="col-span-1 lg:col-span-3">
          {/* Header Row */}
          <div className="bg-white border border-[#ededed] rounded-md shadow-jumia px-4 py-3 flex items-center justify-between mb-4">
            <h3 className="text-xs font-black text-black uppercase tracking-wider m-0">
              {selectedCategory === "All Categories" || !selectedCategory
                ? "Official Store Products"
                : `${selectedCategory}`}
            </h3>
            <span className="text-[10px] font-semibold text-[#75757a]">
              Showing {filteredProducts.length} items
            </span>
          </div>

          {/* Empty Results state */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-md shadow-jumia border border-[#ededed] text-center py-16 px-4">
              <h3 className="text-sm font-bold text-[#3e3e3f]">No matching products found</h3>
              <p className="text-xs text-[#75757a] mt-1 max-w-sm mx-auto leading-relaxed">
                We couldn't find any results for your current settings. Try clearing searches or increasing the price filter.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-6 px-5 py-2.5 bg-primary-orange hover:bg-primary-orange-hover text-white font-black uppercase text-xs rounded transition-colors cursor-pointer"
              >
                Clear Filter Settings
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {filteredProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  product={prod}
                  onOpenQuickView={onOpenQuickView}
                />
              ))}
            </div>
          )}
        </main>

      </div>
    </div>
  );
}
