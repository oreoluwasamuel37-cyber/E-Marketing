import React from "react";
import { Star, ShoppingCart, Info } from "lucide-react";
import { formatCurrency } from "../utils/format";
import { useCart } from "../hooks/useCart";

// Helper component to render gorgeous, stylized SVG illustrations for each e-commerce product
function ProductIllustration({ productId, category }) {
  const getIllustration = () => {
    switch (productId) {
      case "phone-samsung-a34": // Smartphone
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-blue-500" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="32" y="15" width="36" height="70" rx="8" fill="#fafafa" stroke="#3b82f6" strokeWidth="3" />
            <circle cx="50" cy="22" r="1.5" fill="#3b82f6" />
            <rect x="38" y="28" width="24" height="42" rx="2" fill="#ebf8ff" stroke="#93c5fd" />
            <circle cx="50" cy="78" r="3" stroke="#3b82f6" />
          </svg>
        );
      case "app-binatone-fan": // Fan
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-[#4b5563]" fill="none" stroke="currentColor" strokeWidth="2">
            {/* Base stand */}
            <path d="M35 85 h 30 M50 55 v 30" strokeWidth="3" strokeLinecap="round" />
            {/* Fan Guard */}
            <circle cx="50" cy="38" r="22" stroke="#6b7280" strokeWidth="2.5" />
            {/* Fan Blades */}
            <circle cx="50" cy="38" r="4" fill="#374151" />
            <path d="M50 38 c 5 -10, 10 -5, 0 0 c -5 10, -10 5, 0 0" fill="#9ca3af" />
            <path d="M50 38 c 10 5, 5 10, 0 0 c -10 -5, -5 -10, 0 0" fill="#9ca3af" />
          </svg>
        );
      case "comp-tplink-switch": // Network switch
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-slate-400" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="15" y="40" width="70" height="24" rx="3" fill="#f8fafc" stroke="#64748b" strokeWidth="3" />
            <circle cx="23" cy="52" r="1.5" fill="#10b981" />
            <circle cx="28" cy="52" r="1.5" fill="#10b981" />
            {/* Ethernet ports */}
            <rect x="42" y="46" width="6" height="8" rx="1" fill="#475569" />
            <rect x="52" y="46" width="6" height="8" rx="1" fill="#475569" />
            <rect x="62" y="46" width="6" height="8" rx="1" fill="#475569" />
            <rect x="72" y="46" width="6" height="8" rx="1" fill="#475569" />
          </svg>
        );
      case "beauty-eucerin-serum": // Lotion bottle
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-amber-600" fill="none" stroke="currentColor" strokeWidth="2">
            {/* Cap */}
            <rect x="42" y="15" width="16" height="10" rx="1" fill="#f59e0b" stroke="#d97706" />
            {/* Shoulder */}
            <path d="M35 38 C 35 28, 65 28, 65 38" strokeWidth="2.5" />
            {/* Body */}
            <rect x="32" y="38" width="36" height="47" rx="4" fill="#fffbeb" stroke="#d97706" strokeWidth="3" />
            {/* Label */}
            <rect x="38" y="48" width="24" height="24" fill="#ffffff" stroke="#f59e0b" strokeWidth="1" />
            <line x1="42" y1="54" x2="58" y2="54" stroke="#d97706" strokeWidth="1.5" />
            <line x1="44" y1="60" x2="56" y2="60" stroke="#78350f" strokeWidth="1" />
          </svg>
        );
      case "elec-ecoflow-solar": // Solar generator
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-slate-800" fill="none" stroke="currentColor" strokeWidth="2">
            {/* Case body */}
            <rect x="22" y="25" width="56" height="52" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="3.5" />
            {/* Handle on top */}
            <path d="M38 25 v -5 h 24 v 5" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
            {/* Control Screen */}
            <rect x="32" y="35" width="36" height="15" rx="2" fill="#020617" stroke="#38bdf8" />
            <circle cx="42" cy="42" r="1.5" fill="#38bdf8" />
            <circle cx="58" cy="42" r="1.5" fill="#22c55e" />
            {/* Plug outlets */}
            <rect x="32" y="58" width="8" height="8" rx="1" fill="#0f172a" />
            <rect x="46" y="58" width="8" height="8" rx="1" fill="#0f172a" />
            <rect x="60" y="58" width="8" height="8" rx="1" fill="#0f172a" />
          </svg>
        );
      case "app-syinix-washer": // Washing machine
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-slate-500" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="24" y="15" width="52" height="70" rx="4" fill="#fafafa" stroke="#64748b" strokeWidth="3.5" />
            {/* Control line */}
            <line x1="24" y1="30" x2="76" y2="30" stroke="#475569" strokeWidth="2" />
            <circle cx="34" cy="22" r="2.5" fill="#e2e8f0" stroke="#475569" />
            <circle cx="44" cy="22" r="1.5" fill="#38bdf8" />
            <circle cx="50" cy="22" r="1.5" fill="#475569" />
            {/* Window */}
            <circle cx="50" cy="55" r="18" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="3" />
            {/* Inner spin drum */}
            <circle cx="50" cy="55" r="12" stroke="#cbd5e1" strokeWidth="2.5" strokeDasharray="4 2" />
          </svg>
        );
      case "app-iron-binatone": // Pressing iron
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-blue-600" fill="none" stroke="currentColor" strokeWidth="2">
            {/* Soleplate base */}
            <path d="M15 72 L 72 72 C 85 72, 85 58, 70 54 L 35 48 C 22 45, 15 54, 15 72 Z" fill="#f8fafc" stroke="#3b82f6" strokeWidth="3" />
            {/* Handle bar */}
            <path d="M22 52 C 22 30, 68 30, 68 50" stroke="#1d4ed8" strokeWidth="4.5" strokeLinecap="round" />
            {/* Dial knob */}
            <circle cx="44" cy="58" r="6" fill="#f59e0b" stroke="#d97706" />
          </svg>
        );
      case "fashion-mens-tee": // T-Shirt
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M50 16 L 38 24 L 20 30 L 28 44 L 38 38 v 42 h 24 V 38 L 72 44 L 80 30 L 62 24 Z" fill="#ecfdf5" stroke="#10b981" strokeWidth="3.5" />
            {/* Neck cutout */}
            <path d="M42 21.5 A 10 10 0 0 0 58 21.5" stroke="#10b981" strokeWidth="2" />
          </svg>
        );
      case "baby-diaper-molfix": // Diaper
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-teal-600" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 30 h 60 v 14 C 80 62, 68 76, 50 76 C 32 76, 20 62, 20 44 Z" fill="#f0fdfa" stroke="#0d9488" strokeWidth="3" />
            <path d="M20 42 c 12 0, 12 18, 30 18 c 18 0, 18 -18, 30 -18" stroke="#5cd1c5" strokeWidth="2" />
            <rect x="36" y="30" width="28" height="6" fill="#0d9488" rx="1" />
          </svg>
        );
      case "gaming-ps5-controller": // Gamepad
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-[#374151]" fill="none" stroke="currentColor" strokeWidth="2">
            {/* Controller handles */}
            <path d="M22 35 C 16 55, 26 80, 36 76 L 45 68 h 10 L 64 76 C 74 80, 84 55, 78 35 C 72 25, 28 25, 22 35 Z" fill="#fafafa" stroke="#6b7280" strokeWidth="3.5" />
            {/* D-Pad cross */}
            <path d="M30 46 h 6 v -6 h 4 v 6 h 6 v 4 h -6 v 6 h -4 v -6 h -6 z" fill="#9ca3af" />
            {/* Joystick buttons */}
            <circle cx="42" cy="56" r="5" fill="#4b5563" />
            <circle cx="58" cy="56" r="5" fill="#4b5563" />
            {/* Action buttons */}
            <circle cx="68" cy="43" r="2.5" fill="#ec4899" />
            <circle cx="68" cy="51" r="2.5" fill="#3b82f6" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full text-slate-400" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="25" y="25" width="50" height="50" rx="8" stroke="currentColor" />
            <circle cx="50" cy="50" r="10" />
          </svg>
        );
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center p-4 relative">
      <div className="w-28 h-28 relative z-10 transition-transform duration-300 group-hover:scale-105">
        {getIllustration()}
      </div>
    </div>
  );
}

export default function ProductCard({ product, onOpenQuickView }) {
  const { addToCart, cart } = useCart();
  const cartItem = cart.find((item) => item.id === product.id);
  const inCartQty = cartItem ? cartItem.quantity : 0;

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="group relative bg-white border border-[#ededed] rounded shadow-jumia hover:shadow-jumia-hover hover:scale-[1.005] transition-all duration-200 flex flex-col justify-between overflow-hidden p-3 h-full">
      
      {/* Top Section - Image & Badge */}
      <div className="relative aspect-square w-full bg-[#f8f8f9] rounded overflow-hidden cursor-pointer" onClick={() => onOpenQuickView(product)}>
        {/* Discount Badge */}
        {product.tag && (
          <span className="absolute top-2 left-2 z-10 px-2 py-0.5 text-[10px] font-black rounded-sm bg-[#feefe2] text-primary-orange">
            {product.tag}
          </span>
        )}

        <ProductIllustration productId={product.id} category={product.category} />
      </div>

      {/* Middle Section - Title and Price */}
      <div className="mt-3 flex-1 flex flex-col justify-between">
        <div onClick={() => onOpenQuickView(product)} className="cursor-pointer">
          {/* Category */}
          <span className="text-[10px] text-[#75757a] font-medium tracking-wide uppercase">
            {product.category}
          </span>
          {/* Name */}
          <h3 className="text-xs text-[#3e3e3f] mt-1 font-normal line-clamp-2 leading-tight group-hover:text-primary-orange transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Pricing & Stock Details */}
        <div className="mt-2.5">
          {/* Price Tag */}
          <div className="flex flex-col">
            <span className="text-sm font-bold text-[#000000]">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[10px] text-[#75757a] line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Flash Sales stock progress bar */}
          {product.flashSale && (
            <div className="mt-2">
              <div className="flex justify-between text-[9px] text-[#75757a] font-semibold">
                <span>{product.stock} items left</span>
                <span>{product.soldProgress}% sold</span>
              </div>
              <div className="w-full bg-[#ededed] h-1 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-primary-orange rounded-full transition-all duration-300"
                  style={{ width: `${product.soldProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Rating */}
          <div className="flex items-center gap-1 mt-2.5">
            <div className="flex text-amber-500">
              <Star className="w-3 h-3 fill-current text-primary-orange" />
            </div>
            <span className="text-[10px] font-bold text-[#3e3e3f]">{product.rating}</span>
            <span className="text-[9px] text-[#75757a]">({product.reviewCount})</span>
          </div>
        </div>
      </div>

      {/* Action button - Solid Orange Add to Cart */}
      <div className="mt-4 pt-3 border-t border-[#f1f1f2]">
        {product.stock === 0 ? (
          <button
            disabled
            className="w-full py-2 bg-[#ededed] text-[#75757a] rounded text-[10px] font-bold uppercase tracking-wider cursor-not-allowed"
          >
            Sold Out
          </button>
        ) : (
          <button
            onClick={handleAdd}
            className="w-full py-2 bg-primary-orange hover:bg-primary-orange-hover active:scale-[0.98] text-white rounded text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm shadow-orange-500/10"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add To Cart {inCartQty > 0 && `(${inCartQty})`}
          </button>
        )}
      </div>
    </div>
  );
}
