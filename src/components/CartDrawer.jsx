import React, { useState } from "react";
import { useCart } from "../hooks/useCart";
import { formatCurrency } from "../utils/format";
import { X, Plus, Minus, Trash2, Tag, Percent, AlertCircle } from "lucide-react";

export default function CartDrawer({ isOpen, onClose, onOpenCheckout }) {
  const {
    cart,
    promoCode,
    promoError,
    discountPercent,
    discountAmount,
    shippingCost,
    subtotal,
    tax,
    total,
    updateQuantity,
    removeFromCart,
    applyPromo,
    removePromo,
  } = useCart();

  const [promoInput, setPromoInput] = useState("");

  if (!isOpen) return null;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const success = applyPromo(promoInput);
    if (success) {
      setPromoInput("");
    }
  };

  // Free shipping threshold indicator math (₦100,000)
  const shippingThreshold = 100000;
  const remainingForFreeShipping = Math.max(0, shippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / shippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#000000]/60 backdrop-blur-xs transition-opacity duration-300"
      ></div>

      {/* Drawer Container */}
      <div className="relative w-full max-w-md bg-white border-l border-[#ededed] h-full flex flex-col justify-between shadow-2xl animate-[slideIn_0.25s_cubic-bezier(0.16,1,0.3,1)_forwards] z-10 text-[#3e3e3f]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#ededed] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-black text-black m-0 uppercase tracking-wider">Cart Details</h2>
            <span className="px-2 py-0.5 rounded bg-[#f1f1f2] text-[#75757a] text-[10px] font-bold">
              {cart.reduce((sum, item) => sum + item.quantity, 0)} Items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-[#f1f1f2] border border-transparent text-[#75757a] hover:text-black transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#f8f8f9]">
          {/* Free Shipping Progress bar */}
          {cart.length > 0 && (
            <div className="p-4 rounded bg-white border border-[#ededed] shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <span className="text-[#3e3e3f]">
                  {remainingForFreeShipping > 0 ? (
                    <>Add <span className="text-primary-orange font-black">{formatCurrency(remainingForFreeShipping)}</span> more for Free Shipping</>
                  ) : (
                    <span className="text-emerald-600 font-bold">Congrats! You unlocked Free Shipping</span>
                  )}
                </span>
                <span className="text-[#75757a]">{Math.round(freeShippingProgress)}%</span>
              </div>
              <div className="w-full bg-[#ededed] h-1.5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary-orange rounded-full transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          {cart.length === 0 ? (
            <div className="h-2/3 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-4 text-primary-orange">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-black uppercase tracking-wider">Your cart is empty</h3>
              <p className="mt-1.5 text-xs text-[#75757a] max-w-xs leading-normal">
                Browse our hot flash sales or category selections to fill your cart.
              </p>
              <button
                onClick={onClose}
                className="mt-6 px-6 py-2.5 bg-primary-orange hover:bg-primary-orange-hover text-white text-xs font-black uppercase rounded shadow-md transition-all cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-3 rounded bg-white border border-[#ededed] shadow-sm"
                >
                  {/* Miniature SVG placeholder of the product */}
                  <div className="w-16 h-16 rounded bg-[#f8f8f9] flex items-center justify-center p-2 shrink-0 border border-[#ededed]">
                    <svg viewBox="0 0 100 100" className="w-8 h-8 text-[#75757a]" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="25" y="25" width="50" height="50" rx="8" stroke="currentColor" />
                      <circle cx="50" cy="50" r="10" />
                    </svg>
                  </div>

                  {/* Item text details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold text-[#000000] truncate pr-2 leading-tight">{item.name}</h4>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[#75757a] hover:text-[#e61622] p-1 cursor-pointer transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-[9px] font-bold text-primary-orange uppercase tracking-wider block mt-1">
                      {item.category}
                    </span>

                    <div className="flex items-center justify-between mt-3">
                      {/* Qty adjustments */}
                      <div className="flex items-center bg-[#f8f8f9] rounded border border-[#ededed]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2.5 py-1 text-[#75757a] hover:text-black transition-colors cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-[#000000] select-none">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2.5 py-1 text-[#75757a] hover:text-black transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Line pricing */}
                      <span className="text-xs font-black text-black">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Checkout Calculations Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#ededed] bg-white shadow-lg">
            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromo} className="flex gap-2 mb-4">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#75757a]" />
                <input
                  type="text"
                  placeholder="Promo Code (AETHER25, WELCOME10)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded border border-[#a3a3a3] focus:border-primary-orange text-xs outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-[#ededed] hover:bg-slate-200 text-black border border-[#a3a3a3] rounded text-xs font-bold cursor-pointer"
              >
                Apply
              </button>
            </form>

            {promoError && (
              <div className="flex items-center gap-1.5 text-[#e61622] text-xs mb-3 font-semibold">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{promoError}</span>
              </div>
            )}

            {promoCode && (
              <div className="flex items-center justify-between p-2 rounded bg-orange-50 border border-orange-200 mb-3 text-xs font-semibold">
                <div className="flex items-center gap-1 text-primary-orange">
                  <Percent className="w-3.5 h-3.5" />
                  <span>Code <strong>{promoCode}</strong> Activated ({discountPercent * 100}% off)</span>
                </div>
                <button
                  onClick={removePromo}
                  className="text-[#75757a] hover:text-black font-black"
                >
                  Remove
                </button>
              </div>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-2 mb-4 text-xs text-[#75757a] border-b border-[#ededed] pb-3 font-semibold">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-[#000000]">{formatCurrency(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-primary-orange">
                  <span>Promo Code Discount</span>
                  <span>-{formatCurrency(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="text-[#000000]">
                  {shippingCost === 0 ? "Free" : formatCurrency(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>V.A.T (8.25%)</span>
                <span className="text-[#000000]">{formatCurrency(tax)}</span>
              </div>
            </div>

            <div className="flex justify-between items-baseline mb-4">
              <span className="text-xs font-bold uppercase text-black">Total Cost</span>
              <span className="text-xl font-black text-primary-orange">
                {formatCurrency(total)}
              </span>
            </div>

            <button
              onClick={onOpenCheckout}
              className="w-full py-3.5 bg-primary-orange hover:bg-primary-orange-hover text-white text-xs font-black tracking-wider uppercase rounded shadow-md active:scale-[0.99] transition-all cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
