import React, { useState } from "react";
import { CartProvider } from "./hooks/useCart";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProductCatalog from "./components/ProductCatalog";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import QuickViewModal from "./components/QuickViewModal";
import { ShieldCheck, Mail, Phone, MapPin, ChevronRight } from "lucide-react";

function ShoppingExperience() {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const handleOpenCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    // Clear search query when selecting a category to avoid confusing filter conflicts
    setSearchQuery("");

    // Smooth scroll down to the product catalog grid
    setTimeout(() => {
      document.getElementById("catalog-section")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  };

  return (
    <div className="min-h-screen bg-[#f1f1f2] flex flex-col justify-between selection:bg-orange-500/20 selection:text-primary-orange">
      
      {/* Sticky header */}
      <Header
        onOpenCart={() => setIsCartOpen(true)}
        onSearch={(query) => {
          setSearchQuery(query);
          setSelectedCategory("All Categories"); // Reset category on active text searches
          // Scroll down to the products list results
          setTimeout(() => {
            document.getElementById("catalog-section")?.scrollIntoView({ behavior: "smooth" });
          }, 80);
        }}
      />

      {/* Hero Panel (Sidebar + Carousel Banners) - Only show on homepage with no search queries */}
      {!searchQuery && (
        <HeroSection
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
        />
      )}

      {/* Main product display */}
      <main className="flex-grow">
        <ProductCatalog
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery("")}
          onOpenQuickView={(prod) => setQuickViewProduct(prod)}
        />
      </main>

      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onOpenCheckout={handleOpenCheckout}
      />

      {/* Multi-step Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      {/* Specification sheets overlay */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={quickViewProduct !== null}
        onClose={() => setQuickViewProduct(null)}
      />

      {/* Jumia themed dense footer */}
      <footer className="bg-[#282828] text-white mt-16 border-t-4 border-primary-orange">
        
        {/* Top Segment: Newsletter Sign Up */}
        <div className="bg-[#4a4a4a] py-8">
          <div className="max-w-[1184px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-sm font-black tracking-wider uppercase text-primary-orange">shop-smart Newsletter</span>
              <h3 className="text-base font-bold text-white m-0 mt-1">Keep updated with flash sales, promo deals, and special collections!</h3>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex items-center w-full md:w-96 rounded overflow-hidden border border-[#75757a]">
              <input
                type="email"
                placeholder="Enter E-mail Address"
                className="flex-grow px-3 py-2 text-xs text-[#3e3e3f] bg-white outline-none"
              />
              <button
                type="submit"
                className="bg-primary-orange hover:bg-primary-orange-hover text-white text-[10px] font-black uppercase px-5 py-2.5 transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Middle Segment: Info columns */}
        <div className="max-w-[1184px] mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1: Help Centre */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-[#a3a3a3] mb-4">Let Us Help You</h4>
            <ul className="space-y-2 text-xs text-[#e5e5e5] font-semibold">
              <li><a href="#" className="hover:underline">Help Center</a></li>
              <li><a href="#" className="hover:underline">Contact Us</a></li>
              <li><a href="#" className="hover:underline">How to shop on shop-smart</a></li>
              <li><a href="#" className="hover:underline">Delivery timelines & fees</a></li>
              <li><a href="#" className="hover:underline">Returns & Refund Policy</a></li>
            </ul>
          </div>

          {/* Column 2: About shop-smart */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-[#a3a3a3] mb-4">About shop-smart</h4>
            <ul className="space-y-2 text-xs text-[#e5e5e5] font-semibold">
              <li><a href="#" className="hover:underline">About Us</a></li>
              <li><a href="#" className="hover:underline">shop-smart Careers</a></li>
              <li><a href="#" className="hover:underline">shop-smart Express Delivery</a></li>
              <li><a href="#" className="hover:underline">Terms and Conditions</a></li>
              <li><a href="#" className="hover:underline">Privacy Notice</a></li>
            </ul>
          </div>

          {/* Column 3: Make Money */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-[#a3a3a3] mb-4">Make Money</h4>
            <ul className="space-y-2 text-xs text-[#e5e5e5] font-semibold">
              <li><a href="#" className="hover:underline">Sell on shop-smart</a></li>
              <li><a href="#" className="hover:underline">Become a Sales Consultant (J-Force)</a></li>
              <li><a href="#" className="hover:underline">Join shop-smart Logistics Service</a></li>
            </ul>
          </div>

          {/* Column 4: Contact details */}
          <div className="space-y-3.5 text-xs text-[#e5e5e5] font-semibold">
            <h4 className="text-xs font-black uppercase tracking-widest text-[#a3a3a3] mb-4">Secure Checkout</h4>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary-orange" />
              <span>VeriSign SSL secured connection</span>
            </div>
            <div className="border border-[#4a4a4a] p-3 rounded space-y-1.5 text-[10.5px]">
              <div className="flex gap-2 items-center"><Mail className="w-3.5 h-3.5" /> <span>support@shop-smart.com</span></div>
              <div className="flex gap-2 items-center"><Phone className="w-3.5 h-3.5" /> <span>02018883300</span></div>
            </div>
          </div>
        </div>

        {/* Bottom Ribbon segment */}
        <div className="bg-[#1c1c1c] py-4 text-[10px] text-[#a3a3a3] font-semibold">
          <div className="max-w-[1184px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span>© {new Date().getFullYear()} shop-smart Portal. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
              <a href="#" className="hover:text-white transition-colors">Refund policy</a>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <ShoppingExperience />
    </CartProvider>
  );
}
