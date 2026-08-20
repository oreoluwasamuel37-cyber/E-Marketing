import React from "react";
import { X, Star, ShieldCheck, ShoppingBag } from "lucide-react";
import { formatCurrency } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function QuickViewModal({ product, isOpen, onClose }) {
  const { addToCart, cart } = useCart();

  if (!isOpen || !product) return null;

  const cartItem = cart.find((item) => item.id === product.id);
  const qty = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    addToCart(product);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="absolute inset-0 bg-[#000000]/60 backdrop-blur-xs"></div>

      {/* Modal Container */}
      <div className="relative w-full max-w-xl bg-white border border-[#ededed] rounded-lg overflow-hidden shadow-2xl animate-[modal-in_0.3s_cubic-bezier(0.34,1.56,0.64,1)_forwards] z-10 p-6 md:p-8 flex flex-col md:flex-row gap-6 text-[#3e3e3f]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-md hover:bg-[#f1f1f2] border border-transparent text-[#75757a] hover:text-black transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left: Product Spec Graphic */}
        <div className="w-full md:w-48 aspect-square md:h-auto bg-[#f8f8f9] rounded border border-[#ededed] flex items-center justify-center shrink-0 p-4">
          <svg viewBox="0 0 100 100" className="w-24 h-24 text-primary-orange" fill="none" stroke="currentColor" strokeWidth="2.5">
            <rect x="25" y="25" width="50" height="50" rx="8" stroke="currentColor" />
            <circle cx="50" cy="50" r="10" />
          </svg>
        </div>

        {/* Right: Technical Spec Sheets */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-black tracking-widest text-primary-orange uppercase block mb-1">
              Official datasheet
            </span>
            <h2 className="text-base font-black text-black m-0 tracking-tight leading-snug">{product.name}</h2>

            <div className="flex items-center gap-1.5 mt-2 mb-4">
              <Star className="w-3.5 h-3.5 fill-current text-primary-orange" />
              <span className="text-xs font-bold text-black">{product.rating}</span>
              <span className="text-[10px] text-[#75757a]">({product.reviewCount} user evaluations)</span>
            </div>

            <p className="text-xs text-[#75757a] leading-relaxed mb-4">{product.description}</p>

            {/* Spec breakdown table */}
            <div className="border border-[#ededed] rounded overflow-hidden mb-4">
              <div className="px-4 py-2 border-b border-[#ededed] bg-[#f8f8f9] text-[9px] font-black uppercase tracking-widest text-[#75757a]">
                Product Specifications
              </div>
              <div className="p-3 text-xs space-y-1.5 font-semibold">
                {Object.entries(product.specs || {}).map(([key, val]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-[#75757a] capitalize">{key}</span>
                    <span className="text-black">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key feature pills */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {(product.features || []).map((feat, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 bg-[#fcf8f2] border border-orange-100 rounded text-[9px] font-black text-primary-orange uppercase tracking-wide"
                >
                  ✓ {feat}
                </span>
              ))}
            </div>
          </div>

          {/* Pricing & Add to Cart button */}
          <div className="flex items-center justify-between pt-4 border-t border-[#ededed]">
            <span className="text-lg font-black text-black">{formatCurrency(product.price)}</span>
            
            <button
              onClick={handleAdd}
              className="px-5 py-2.5 bg-primary-orange hover:bg-primary-orange-hover text-white text-xs font-black uppercase rounded flex items-center gap-2 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add To Cart {qty > 0 && `(${qty})`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
