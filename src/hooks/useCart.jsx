import React, { createContext, useContext, useState, useEffect, useMemo } from "react";

const CartContext = createContext(null);

const PROMO_CODES = {
  WELCOME10: 0.10, // 10% off
  AETHER25: 0.25,  // 25% off
  SUPER50: 0.50,   // 50% off for test
};

export function CartProvider({ children }) {
  // Load initial cart from localStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("aether_cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      console.error("Error reading cart from localStorage", e);
      return [];
    }
  });

  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState("");
  const [shippingMethod, setShippingMethod] = useState("standard"); // 'standard' | 'express' | 'next-day'

  // Persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("aether_cart", JSON.stringify(cart));
    } catch (e) {
      console.error("Error saving cart to localStorage", e);
    }
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        // Enforce stock limit
        const newQty = existingItem.quantity + 1;
        if (newQty > product.stock) {
          alert(`Sorry, only ${product.stock} items available in stock.`);
          return prevCart;
        }
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: newQty } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === productId) {
          // Enforce stock limit
          if (quantity > item.stock) {
            alert(`Sorry, only ${item.stock} items available in stock.`);
            return item;
          }
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setPromoCode("");
    setDiscountPercent(0);
    setPromoError("");
    setShippingMethod("standard");
  };

  const applyPromo = (code) => {
    const sanitized = code.trim().toUpperCase();
    if (PROMO_CODES[sanitized] !== undefined) {
      setPromoCode(sanitized);
      setDiscountPercent(PROMO_CODES[sanitized]);
      setPromoError("");
      return true;
    } else {
      setPromoError("Invalid promo code");
      return false;
    }
  };

  const removePromo = () => {
    setPromoCode("");
    setDiscountPercent(0);
    setPromoError("");
  };

  // Memoized pricing math
  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    return subtotal * discountPercent;
  }, [subtotal, discountPercent]);

  const shippingCost = useMemo(() => {
    if (cart.length === 0) return 0;
    
    // Free standard shipping if subtotal > 100,000
    let base = 0;
    if (shippingMethod === "standard") {
      base = subtotal >= 100000 ? 0 : 2500;
    } else if (shippingMethod === "express") {
      base = 5000;
    } else if (shippingMethod === "next-day") {
      base = 10000;
    }
    return base;
  }, [subtotal, shippingMethod, cart.length]);

  const tax = useMemo(() => {
    const taxableAmount = Math.max(0, subtotal - discountAmount);
    return taxableAmount * 0.0825; // 8.25% sales tax
  }, [subtotal, discountAmount]);

  const total = useMemo(() => {
    return Math.max(0, subtotal - discountAmount + shippingCost + tax);
  }, [subtotal, discountAmount, shippingCost, tax]);

  const totalItems = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        promoCode,
        promoError,
        discountPercent,
        discountAmount,
        shippingMethod,
        shippingCost,
        subtotal,
        tax,
        total,
        totalItems,
        setShippingMethod,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyPromo,
        removePromo,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
