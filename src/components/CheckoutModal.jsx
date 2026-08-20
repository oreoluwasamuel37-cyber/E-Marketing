import React, { useState, useEffect } from "react";
import { useCart } from "../hooks/useCart";
import { formatCurrency, generateOrderId } from "../utils/format";
import { X, CreditCard, Truck, User, CheckCircle2, ChevronRight, ArrowLeft } from "lucide-react";

export default function CheckoutModal({ isOpen, onClose }) {
  const {
    cart,
    shippingMethod,
    setShippingMethod,
    shippingCost,
    subtotal,
    discountAmount,
    tax,
    total,
    clearCart,
  } = useCart();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Method, 3: Payment, 4: Success
  const [orderId, setOrderId] = useState("");

  // Form Field States
  const [shippingForm, setShippingForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
  });

  const [paymentForm, setPaymentForm] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  // Validation States
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setErrors({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Handle Form changes & Auto-formatting
  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === "cardNumber") {
      const digits = value.replace(/\D/g, "").slice(0, 16);
      const groups = digits.match(/.{1,4}/g);
      formattedValue = groups ? groups.join(" ") : "";
    } else if (name === "expiry") {
      const digits = value.replace(/\D/g, "").slice(0, 4);
      if (digits.length >= 3) {
        formattedValue = `${digits.slice(0, 2)}/${digits.slice(2)}`;
      } else {
        formattedValue = digits;
      }
    } else if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").slice(0, 3);
    }

    setPaymentForm((prev) => ({ ...prev, [name]: formattedValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Field validation checks
  const validateShipping = () => {
    const newErrors = {};
    if (!shippingForm.name.trim()) newErrors.name = "Full name is required";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!shippingForm.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(shippingForm.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!shippingForm.address.trim()) newErrors.address = "Street address is required";
    if (!shippingForm.city.trim()) newErrors.city = "City is required";
    if (!shippingForm.state.trim()) newErrors.state = "State/Region is required";

    if (!shippingForm.zip.trim()) {
      newErrors.zip = "Zip code is required";
    } else if (!/^\d{5,6}$/.test(shippingForm.zip.trim())) {
      newErrors.zip = "Zip code must be 5 or 6 digits";
    }

    if (!shippingForm.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (shippingForm.phone.replace(/\D/g, "").length < 8) {
      newErrors.phone = "Invalid phone number length";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePayment = () => {
    const newErrors = {};
    if (!paymentForm.cardName.trim()) newErrors.cardName = "Cardholder name is required";
    
    const cleanCard = paymentForm.cardNumber.replace(/\s/g, "");
    if (!cleanCard) {
      newErrors.cardNumber = "Card number is required";
    } else if (cleanCard.length !== 16) {
      newErrors.cardNumber = "Card number must be 16 digits";
    }

    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!paymentForm.expiry) {
      newErrors.expiry = "Expiry is required";
    } else if (!expiryRegex.test(paymentForm.expiry)) {
      newErrors.expiry = "Format must be MM/YY";
    } else {
      const [m, y] = paymentForm.expiry.split("/").map(Number);
      const now = new Date();
      const currentYear = now.getFullYear() % 100;
      const currentMonth = now.getMonth() + 1;
      if (y < currentYear || (y === currentYear && m < currentMonth)) {
        newErrors.expiry = "Card has expired";
      }
    }

    if (!paymentForm.cvv) {
      newErrors.cvv = "CVV is required";
    } else if (paymentForm.cvv.length !== 3) {
      newErrors.cvv = "CVV must be 3 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateShipping()) setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      if (validatePayment()) {
        const id = generateOrderId();
        setOrderId(id);
        setStep(4);
      }
    }
  };

  const handlePrevStep = () => {
    if (step > 1 && step < 4) setStep(step - 1);
  };

  const handleConfirmOrder = () => {
    clearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={step === 4 ? null : onClose} className="absolute inset-0 bg-[#000000]/60 backdrop-blur-xs"></div>

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-white border border-[#ededed] rounded-lg overflow-hidden flex flex-col md:flex-row shadow-2xl animate-[modal-in_0.3s_cubic-bezier(0.34,1.56,0.64,1)_forwards] z-10 text-[#3e3e3f]">
        
        {/* Close Button */}
        {step !== 4 && (
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-md hover:bg-[#f1f1f2] border border-transparent text-[#75757a] hover:text-black transition-all cursor-pointer z-20"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* LEFT COLUMN: Checkout form fields */}
        <div className="flex-1 p-6 md:p-8 border-b md:border-b-0 md:border-r border-[#ededed]">
          
          {/* Stepper indicator header */}
          {step < 4 && (
            <div className="mb-6">
              <span className="text-[10px] font-black uppercase tracking-wider text-primary-orange">Secure Portal</span>
              <div className="flex items-center justify-between mt-1">
                <h2 className="text-base font-black text-black m-0 uppercase tracking-wide">
                  {step === 1 && "Shipping Details"}
                  {step === 2 && "Shipping Method"}
                  {step === 3 && "Payment Method"}
                </h2>
                <span className="text-xs font-semibold text-[#75757a]">Step {step} of 3</span>
              </div>

              {/* Progress Bar Indicator */}
              <div className="flex items-center gap-1.5 mt-4">
                <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${step >= 1 ? "bg-primary-orange" : "bg-[#ededed]"}`}></div>
                <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${step >= 2 ? "bg-primary-orange" : "bg-[#ededed]"}`}></div>
                <div className={`h-1 flex-1 rounded-full transition-all duration-300 ${step >= 3 ? "bg-primary-orange" : "bg-[#ededed]"}`}></div>
              </div>
            </div>
          )}

          {/* STEP 1: SHIPPING INFORMATION */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={shippingForm.name}
                  onChange={handleShippingChange}
                  placeholder="e.g. John Doe"
                  className={`w-full px-3 py-2 rounded border ${errors.name ? "border-[#e61622]" : "border-[#a3a3a3]"} focus:border-primary-orange text-xs outline-none`}
                />
                {errors.name && <span className="text-[9.5px] text-[#e61622] font-semibold block mt-1">{errors.name}</span>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={shippingForm.email}
                    onChange={handleShippingChange}
                    placeholder="john@example.com"
                    className={`w-full px-3 py-2 rounded border ${errors.email ? "border-[#e61622]" : "border-[#a3a3a3]"} focus:border-primary-orange text-xs outline-none`}
                  />
                  {errors.email && <span className="text-[9.5px] text-[#e61622] font-semibold block mt-1">{errors.email}</span>}
                </div>
                <div>
                  <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={shippingForm.phone}
                    onChange={handleShippingChange}
                    placeholder="080 1234 5678"
                    className={`w-full px-3 py-2 rounded border ${errors.phone ? "border-[#e61622]" : "border-[#a3a3a3]"} focus:border-primary-orange text-xs outline-none`}
                  />
                  {errors.phone && <span className="text-[9.5px] text-[#e61622] font-semibold block mt-1">{errors.phone}</span>}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">Street Address</label>
                <input
                  type="text"
                  name="address"
                  value={shippingForm.address}
                  onChange={handleShippingChange}
                  placeholder="Street and house number"
                  className={`w-full px-3 py-2 rounded border ${errors.address ? "border-[#e61622]" : "border-[#a3a3a3]"} focus:border-primary-orange text-xs outline-none`}
                />
                {errors.address && <span className="text-[9.5px] text-[#e61622] font-semibold block mt-1">{errors.address}</span>}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1.5">
                  <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">City</label>
                  <input
                    type="text"
                    name="city"
                    value={shippingForm.city}
                    onChange={handleShippingChange}
                    placeholder="Ikeja / City name"
                    className={`w-full px-3 py-2 rounded border ${errors.city ? "border-[#e61622]" : "border-[#a3a3a3]"} focus:border-primary-orange text-xs outline-none`}
                  />
                  {errors.city && <span className="text-[9.5px] text-[#e61622] font-semibold block mt-1">{errors.city}</span>}
                </div>
                <div>
                  <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">State</label>
                  <input
                    type="text"
                    name="state"
                    value={shippingForm.state}
                    onChange={handleShippingChange}
                    placeholder="Lagos State"
                    className={`w-full px-3 py-2 rounded border ${errors.state ? "border-[#e61622]" : "border-[#a3a3a3]"} focus:border-primary-orange text-xs outline-none`}
                  />
                  {errors.state && <span className="text-[9.5px] text-[#e61622] font-semibold block mt-1">{errors.state}</span>}
                </div>
                <div>
                  <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">Zip Code</label>
                  <input
                    type="text"
                    name="zip"
                    value={shippingForm.zip}
                    onChange={handleShippingChange}
                    placeholder="100001"
                    className={`w-full px-3 py-2 rounded border ${errors.zip ? "border-[#e61622]" : "border-[#a3a3a3]"} focus:border-primary-orange text-xs outline-none`}
                  />
                  {errors.zip && <span className="text-[9.5px] text-[#e61622] font-semibold block mt-1">{errors.zip}</span>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: SHIPPING METHODS */}
          {step === 2 && (
            <div className="space-y-4">
              {[
                { id: "standard", label: "Standard Door Delivery", time: "3-5 business days", cost: subtotal >= 100000 ? 0 : 2500 },
                { id: "express", label: "Express Delivery", time: "1-2 business days", cost: 5000 },
                { id: "next-day", label: "Next-Day Priority Delivery", time: "Next business afternoon", cost: 10000 },
              ].map((method) => (
                <div
                  key={method.id}
                  onClick={() => setShippingMethod(method.id)}
                  className={`p-4 rounded border transition-all cursor-pointer flex items-center justify-between ${
                    shippingMethod === method.id
                      ? "border-primary-orange bg-[#feefe2]/40"
                      : "border-[#ededed] hover:border-[#75757a] bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                      shippingMethod === method.id ? "border-primary-orange" : "border-[#a3a3a3]"
                    }`}>
                      {shippingMethod === method.id && (
                        <div className="w-2.5 h-2.5 rounded-full bg-primary-orange"></div>
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-black">{method.label}</h4>
                      <p className="text-[10px] text-[#75757a] mt-0.5">{method.time}</p>
                    </div>
                  </div>
                  <span className="text-xs font-black text-black">
                    {method.cost === 0 ? "Free" : formatCurrency(method.cost)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* STEP 3: PAYMENT METHOD */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">Cardholder Name</label>
                <input
                  type="text"
                  name="cardName"
                  value={paymentForm.cardName}
                  onChange={handlePaymentChange}
                  placeholder="e.g. JOHN DOE"
                  className={`w-full px-3 py-2 rounded border ${errors.cardName ? "border-[#e61622]" : "border-[#a3a3a3]"} focus:border-primary-orange text-xs outline-none`}
                />
                {errors.cardName && <span className="text-[9.5px] text-[#e61622] font-semibold block mt-1">{errors.cardName}</span>}
              </div>

              <div>
                <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">Card Number</label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#75757a]" />
                  <input
                    type="text"
                    name="cardNumber"
                    value={paymentForm.cardNumber}
                    onChange={handlePaymentChange}
                    placeholder="0000 0000 0000 0000"
                    className={`w-full pl-9 pr-3 py-2 rounded border ${errors.cardNumber ? "border-[#e61622]" : "border-[#a3a3a3]"} focus:border-primary-orange text-xs outline-none`}
                  />
                </div>
                {errors.cardNumber && <span className="text-[9.5px] text-[#e61622] font-semibold block mt-1">{errors.cardNumber}</span>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">Expiry Date</label>
                  <input
                    type="text"
                    name="expiry"
                    value={paymentForm.expiry}
                    onChange={handlePaymentChange}
                    placeholder="MM/YY"
                    className={`w-full px-3 py-2 rounded border ${errors.expiry ? "border-[#e61622]" : "border-[#a3a3a3]"} focus:border-primary-orange text-xs outline-none`}
                  />
                  {errors.expiry && <span className="text-[9.5px] text-[#e61622] font-semibold block mt-1">{errors.expiry}</span>}
                </div>
                <div>
                  <label className="text-[10px] font-bold text-[#75757a] uppercase tracking-widest block mb-1">CVV / CVC</label>
                  <input
                    type="password"
                    name="cvv"
                    value={paymentForm.cvv}
                    onChange={handlePaymentChange}
                    placeholder="***"
                    className={`w-full px-3 py-2 rounded border ${errors.cvv ? "border-[#e61622]" : "border-[#a3a3a3]"} focus:border-primary-orange text-xs outline-none`}
                  />
                  {errors.cvv && <span className="text-[9.5px] text-[#e61622] font-semibold block mt-1">{errors.cvv}</span>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: ORDER CONFIRMED */}
          {step === 4 && (
            <div className="flex flex-col items-center justify-center text-center py-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mb-4 text-emerald-600">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-black text-black m-0 uppercase tracking-wide">Order Placed Successfully!</h2>
              <p className="mt-2 text-xs text-[#75757a] max-w-sm leading-normal">
                Thank you for shopping at shop-smart. Your packages will be packaged and delivered according to your priority choice.
              </p>
              
              <div className="mt-6 p-4 w-full rounded bg-[#f8f8f9] border border-[#ededed] text-left text-xs font-semibold">
                <div className="flex justify-between pb-2 border-b border-[#ededed] mb-2">
                  <span className="text-[#75757a]">Order ID</span>
                  <span className="text-primary-orange font-black tracking-wide">{orderId}</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#ededed] mb-2">
                  <span className="text-[#75757a]">Shipment Address</span>
                  <span className="text-black truncate max-w-[155px]">{shippingForm.address}, {shippingForm.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#75757a]">Total Cost Charged</span>
                  <span className="text-black font-black">{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
          )}

          {/* Action buttons */}
          {step < 4 && (
            <div className="mt-8 pt-5 border-t border-[#ededed] flex items-center justify-between">
              {step > 1 ? (
                <button
                  onClick={handlePrevStep}
                  className="flex items-center gap-1 text-xs font-bold text-[#75757a] hover:text-black transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              ) : (
                <div></div>
              )}

              <button
                onClick={handleNextStep}
                className="px-6 py-3.5 bg-primary-orange hover:bg-primary-orange-hover text-white text-xs font-black uppercase tracking-wider flex items-center gap-1 rounded transition-colors shadow-sm cursor-pointer"
              >
                {step === 3 ? "Complete Order" : "Continue"} <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="mt-8 w-full">
              <button
                onClick={handleConfirmOrder}
                className="w-full py-3.5 bg-primary-orange hover:bg-primary-orange-hover text-white text-xs font-black uppercase tracking-wider rounded shadow-md cursor-pointer"
              >
                Return to Shop
              </button>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Interactive Summary details (Step 1-3 only) */}
        {step < 4 && (
          <div className="w-full md:w-60 bg-[#f8f8f9] p-6 md:p-8 flex flex-col justify-between shrink-0">
            <div>
              <h3 className="text-[10px] font-black text-[#75757a] uppercase tracking-widest mb-4">Invoice Summary</h3>
              
              <div className="space-y-3 mb-6 max-h-48 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center gap-3 text-xs font-semibold">
                    <span className="text-[#75757a] truncate flex-1">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="text-black shrink-0">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Total Pricing Breakdowns */}
            <div className="pt-4 border-t border-[#ededed] space-y-2 text-xs font-semibold text-[#75757a]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-black">{formatCurrency(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-primary-orange">
                  <span>Discount</span>
                  <span>-{formatCurrency(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-black">{shippingCost === 0 ? "Free" : formatCurrency(shippingCost)}</span>
              </div>
              <div className="flex justify-between">
                <span>V.A.T</span>
                <span className="text-black">{formatCurrency(tax)}</span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-[#ededed] text-xs font-black">
                <span className="text-black">Grand Total</span>
                <span className="text-black text-sm">{formatCurrency(total)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
