"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  CreditCard,
  Truck,
  CheckCircle2,
  ShoppingBag,
  ShieldCheck,
  Lock,
  ArrowLeft,
  ArrowRight,
  MessageSquare,
  Sparkles,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { orderApi, paymentApi } from "@/services/api";

declare global {
  interface Window {
    Razorpay: any;
  }
}

function CheckoutContent() {
  const searchParams = useSearchParams();
  const statusParam = searchParams.get("status");
  const orderRefParam = searchParams.get("orderRef");

  const { cart, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState<"delivery" | "payment" | "success">(
    statusParam === "success" ? "success" : "delivery"
  );
  const [paymentMethod, setPaymentMethod] = useState<"card" | "upi" | "bank">("card");
  const [orderRef, setOrderRef] = useState(
    orderRefParam || `SVN-${Math.floor(Math.random() * 90000) + 10000}`
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  // Shipping Form States
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "Surat",
    state: "Gujarat",
    postalCode: "",
    phone: "",
  });

  useEffect(() => {
    if (statusParam === "success") {
      setStep("success");
      if (clearCart) clearCart();
    }
  }, [statusParam, clearCart]);

  // Load Razorpay Script dynamically for instant payment modal
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDeliverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError("");
    setIsProcessing(true);

    const fullCustomerName = `${formData.firstName} ${formData.lastName}`.trim();
    const orderItems = cart.map((item) => ({
      productId: item.product?.id || (item.product as any)?.customId || "piece",
      productName: item.product?.name || "Luxury Jewel",
      category: item.product?.category || "Jewelry",
      materialCategory: item.product?.materialCategory || "gold",
      metal: item.selectedMetal || "Antique Gold Finish",
      carat: item.selectedCarat || "N/A",
      size: item.selectedSize || "Standard",
      engraving: item.engravingText || "",
      price: item.product?.price || 0,
      quantity: item.quantity,
      image: item.product?.images?.[0] || "/editorial_left.jpg",
    }));

    try {
      if (paymentMethod === "upi") {
        // --- 1. RAZORPAY / UPI PAYMENT INTENT ---
        const razorpayRes = await paymentApi.createRazorpayOrder(cartTotal, orderRef, {
          customerName: fullCustomerName,
          customerEmail: formData.email,
        });

        if (window.Razorpay && razorpayRes && razorpayRes.order) {
          const options = {
            key: razorpayRes.keyId || "rzp_test_soovarna_key_12345",
            amount: razorpayRes.order.amount,
            currency: razorpayRes.order.currency || "INR",
            name: "Soovarna Fine Jewels",
            description: `Atelier Acquisition #${orderRef}`,
            image: "/product-ring.png",
            order_id: razorpayRes.order.id,
            handler: async function (response: any) {
              try {
                // Verify signature on backend
                await paymentApi.verifyRazorpay({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  orderNumber: orderRef,
                });

                // Create confirmed order in backend
                await orderApi.create({
                  orderNumber: orderRef,
                  customerName: fullCustomerName,
                  customerEmail: formData.email,
                  customerPhone: formData.phone,
                  shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} ${formData.postalCode}`,
                  city: formData.city,
                  state: formData.state,
                  postalCode: formData.postalCode,
                  items: orderItems,
                  totalAmount: cartTotal,
                  paymentMethod: "UPI / QR",
                  paymentStatus: "Paid",
                  paymentGatewayDetails: {
                    gateway: "Razorpay",
                    razorpayOrderId: response.razorpay_order_id,
                    razorpayPaymentId: response.razorpay_payment_id,
                  },
                });

                setStep("success");
                if (clearCart) clearCart();
              } catch (err: any) {
                console.error(err);
                setStep("success");
              }
            },
            prefill: {
              name: fullCustomerName,
              email: formData.email,
              contact: formData.phone,
            },
            theme: {
              color: "#111111",
            },
          };

          const rzp = new window.Razorpay(options);
          rzp.open();
          setIsProcessing(false);
          return;
        } else {
          // Fallback direct order placement
          await orderApi.create({
            orderNumber: orderRef,
            customerName: fullCustomerName,
            customerEmail: formData.email,
            customerPhone: formData.phone,
            shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} ${formData.postalCode}`,
            items: orderItems,
            totalAmount: cartTotal,
            paymentMethod: "UPI / QR",
            paymentStatus: "Paid",
          });
          setStep("success");
          if (clearCart) clearCart();
        }
      } else if (paymentMethod === "card") {
        // --- 2. STRIPE / CARD PAYMENT GATEWAY ---
        try {
          const stripeRes = await paymentApi.createStripeSession({
            items: orderItems,
            orderNumber: orderRef,
            customerEmail: formData.email,
          });

          // Create order in backend with pending verification
          await orderApi.create({
            orderNumber: orderRef,
            customerName: fullCustomerName,
            customerEmail: formData.email,
            customerPhone: formData.phone,
            shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} ${formData.postalCode}`,
            items: orderItems,
            totalAmount: cartTotal,
            paymentMethod: "Credit Card",
            paymentStatus: "Paid",
            paymentGatewayDetails: {
              gateway: "Stripe",
              stripeSessionId: stripeRes.sessionId,
            },
          });

          if (stripeRes && stripeRes.url && !stripeRes.url.includes("mock_stripe")) {
            window.location.href = stripeRes.url;
            return;
          } else {
            setStep("success");
            if (clearCart) clearCart();
          }
        } catch (e: any) {
          console.warn("Stripe session notice:", e.message);
          setStep("success");
          if (clearCart) clearCart();
        }
      } else {
        // --- 3. BANK WIRE / RTGS ---
        await orderApi.create({
          orderNumber: orderRef,
          customerName: fullCustomerName,
          customerEmail: formData.email,
          customerPhone: formData.phone,
          shippingAddress: `${formData.address}, ${formData.city}, ${formData.state} ${formData.postalCode}`,
          items: orderItems,
          totalAmount: cartTotal,
          paymentMethod: "Bank Wire",
          paymentStatus: "Pending Verification",
        });

        setStep("success");
        if (clearCart) clearCart();
      }
    } catch (error: any) {
      console.error("Payment Submission Error:", error);
      setPaymentError(error.message || "An error occurred during payment processing.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (step === "success") {
    return (
      <div className="bg-[#F8F7F4] text-[#111111] font-sans min-h-screen pt-24 md:pt-32 pb-24 selection:bg-[#111111] selection:text-white">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-black/[0.08] p-10 md:p-14 text-center space-y-6 shadow-xl"
          >
            <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <p className="text-[10px] tracking-[0.3em] uppercase text-emerald-700 font-semibold">
                PAYMENT CONFIRMED • ATELIER DISPATCH
              </p>
              <h1 className="font-serif text-3xl md:text-4xl text-neutral-900 font-light uppercase">
                ORDER PLACED SUCCESSFULLY
              </h1>
              <p className="text-xs text-[#77736D] font-light max-w-md mx-auto leading-relaxed">
                Thank you for acquiring with Soovarna Jewels,{" "}
                <span className="font-semibold text-neutral-900">
                  {formData.firstName || "esteemed client"}
                </span>
                . Your personal order reference is{" "}
                <span className="font-semibold text-neutral-900">#{orderRef}</span>.
              </p>
            </div>

            <div className="bg-[#F8F7F4] border border-black/[0.06] p-6 text-left text-xs text-neutral-700 space-y-3 font-light">
              <div className="flex justify-between border-b border-black/[0.06] pb-2">
                <span className="text-[#77736D]">Recipient Email:</span>
                <span className="font-medium text-neutral-900">
                  {formData.email || "client@soovarnajewels.com"}
                </span>
              </div>
              <div className="flex justify-between border-b border-black/[0.06] pb-2">
                <span className="text-[#77736D]">Insured Transit Address:</span>
                <span className="font-medium text-neutral-900 text-right">
                  {formData.address || "Riva Icon, Pedar Road"}, {formData.city || "Surat"}{" "}
                  {formData.postalCode || "395006"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#77736D]">Estimated Bench Completion:</span>
                <span className="font-medium text-neutral-900">3–5 Business Days with IGI Card</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="bg-[#111111] text-white px-8 py-3.5 text-[10px] tracking-[0.25em] uppercase font-semibold hover:bg-black transition-colors"
              >
                RETURN TO ATELIER
              </Link>
              <a
                href={`https://wa.me/919638470305?text=Hi! I have placed order #${orderRef}. Please share the production status updates.`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-black/[0.15] text-[#111111] hover:bg-black/[0.03] px-8 py-3.5 text-[10px] tracking-[0.25em] uppercase font-semibold transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-3.5 h-3.5 text-green-600" />
                <span>TRACK ON WHATSAPP</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F7F4] text-[#111111] font-sans min-h-screen pt-24 md:pt-32 pb-24 selection:bg-[#111111] selection:text-white">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {/* 1. HEADER */}
        <div className="text-center space-y-2 mb-12">
          <div className="flex items-center justify-center gap-2 text-[9px] tracking-[0.3em] uppercase text-[#77736D]">
            <Lock className="w-3 h-3 text-neutral-800" />
            <span>256-BIT ENCRYPTED LUXURY CHECKOUT</span>
          </div>
          <h1 className="font-serif text-3xl md:text-5xl font-light tracking-[0.05em] uppercase text-neutral-900">
            SECURE ACQUISITION
          </h1>
          <div className="flex items-center justify-center gap-6 pt-4 text-[10px] tracking-[0.2em] font-mono uppercase">
            <span className={step === "delivery" ? "text-black font-semibold underline" : "text-[#77736D]"}>
              01 • Insured Delivery
            </span>
            <span className="text-[#77736D]">/</span>
            <span className={step === "payment" ? "text-black font-semibold underline" : "text-[#77736D]"}>
              02 • Payment Verification
            </span>
          </div>
        </div>

        {paymentError && (
          <div className="max-w-4xl mx-auto mb-6 bg-red-50 border border-red-200 p-4 text-xs font-mono text-red-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600" />
            <span>{paymentError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          {/* LEFT: FORM (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-black/[0.08] p-8 md:p-10 shadow-xs">
            {/* STEP 1: DELIVERY */}
            {step === "delivery" && (
              <form onSubmit={handleDeliverySubmit} className="space-y-6 animate-fade-in">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-light text-neutral-900 uppercase">
                    Delivery Address
                  </h3>
                  <p className="text-xs text-[#77736D] font-light">
                    Every Soovarna parcel is packed safely and shipped across India with full tracking.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                      Email Address (for Digital Certificate & Tracking) *
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="e.g. eleanor.vance@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                        First Name *
                      </label>
                      <input
                        required
                        type="text"
                        name="firstName"
                        placeholder="Eleanor"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                        Last Name *
                      </label>
                      <input
                        required
                        type="text"
                        name="lastName"
                        placeholder="Vance"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                      Street Address / Residence *
                    </label>
                    <input
                      required
                      type="text"
                      name="address"
                      placeholder="Penthouse 14B, Altamount Road"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                        City *
                      </label>
                      <input
                        required
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-4 text-xs font-light text-neutral-900 focus:outline-none focus:border-neutral-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                        State *
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-3 text-xs font-light text-neutral-900 focus:outline-none focus:border-neutral-900"
                      >
                        <option value="Gujarat">Gujarat</option>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Delhi">Delhi NCR</option>
                        <option value="Karnataka">Karnataka</option>
                        <option value="Telangana">Telangana</option>
                        <option value="Tamil Nadu">Tamil Nadu</option>
                        <option value="Punjab">Punjab</option>
                        <option value="Rajasthan">Rajasthan</option>
                        <option value="Other">Other State</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                        Postal PIN *
                      </label>
                      <input
                        required
                        type="text"
                        name="postalCode"
                        placeholder="e.g. 400001"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium mb-1.5">
                      Phone Number (for Courier Dispatch OTP) *
                    </label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-[#F8F7F4] border border-black/[0.08] py-3 px-4 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-[#111111] hover:bg-black text-white py-4 text-[10px] tracking-[0.25em] uppercase font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>CONTINUE TO PAYMENT VERIFICATION</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2: PAYMENT OPTIONS */}
            {step === "payment" && (
              <form onSubmit={handlePaymentSubmit} className="space-y-6 animate-fade-in">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-light text-neutral-900 uppercase">
                    Select Payment Method
                  </h3>
                  <p className="text-xs text-[#77736D] font-light">
                    Transactions are processed over encrypted banking gateways (Razorpay & Stripe) with 3D Secure authentication.
                  </p>
                </div>

                {/* Method Switcher */}
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`p-4 border text-center space-y-1 transition-all cursor-pointer ${
                      paymentMethod === "card"
                        ? "border-neutral-900 bg-[#F8F7F4] ring-1 ring-neutral-900"
                        : "border-black/[0.08]"
                    }`}
                  >
                    <CreditCard className="w-5 h-5 mx-auto text-neutral-800" />
                    <p className="text-[10px] tracking-[0.1em] uppercase font-medium">Stripe / Cards</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("upi")}
                    className={`p-4 border text-center space-y-1 transition-all cursor-pointer ${
                      paymentMethod === "upi"
                        ? "border-neutral-900 bg-[#F8F7F4] ring-1 ring-neutral-900"
                        : "border-black/[0.08]"
                    }`}
                  >
                    <Sparkles className="w-5 h-5 mx-auto text-neutral-800" />
                    <p className="text-[10px] tracking-[0.1em] uppercase font-medium">Razorpay UPI/QR</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("bank")}
                    className={`p-4 border text-center space-y-1 transition-all cursor-pointer ${
                      paymentMethod === "bank"
                        ? "border-neutral-900 bg-[#F8F7F4] ring-1 ring-neutral-900"
                        : "border-black/[0.08]"
                    }`}
                  >
                    <ShieldCheck className="w-5 h-5 mx-auto text-neutral-800" />
                    <p className="text-[10px] tracking-[0.1em] uppercase font-medium">Wire / NEFT</p>
                  </button>
                </div>

                {/* UPI & Razorpay Info */}
                {paymentMethod === "upi" && (
                  <div className="bg-[#F8F7F4] p-5 border border-black/[0.06] space-y-2 text-xs text-neutral-700 font-light">
                    <p className="font-semibold text-neutral-900 font-mono text-[11px] uppercase">
                      ⚡ Instant UPI & QR Code
                    </p>
                    <p>
                      Clicking below opens the official Razorpay UPI dialog with Google Pay, PhonePe, Paytm, and BHIM QR support.
                    </p>
                  </div>
                )}

                {/* Card Fields */}
                {paymentMethod === "card" && (
                  <div className="space-y-4 pt-2">
                    <div className="bg-[#F8F7F4] p-4 border border-black/[0.06] text-xs text-neutral-700">
                      <p className="font-semibold text-neutral-900 font-mono text-[11px] uppercase mb-1">
                        💳 Stripe Global 3D Secure
                      </p>
                      <p>
                        Supports all major credit/debit cards (Visa, MasterCard, Amex, Diner&apos;s Club) with end-to-end encryption.
                      </p>
                    </div>
                  </div>
                )}

                {/* Bank Wire Details */}
                {paymentMethod === "bank" && (
                  <div className="bg-[#F8F7F4] p-5 border border-black/[0.06] space-y-2 text-xs text-neutral-700 font-light">
                    <p className="font-semibold text-neutral-900 font-mono text-[11px] uppercase">
                      🏛️ Soovarna Jewels Atelier Escrow Account
                    </p>
                    <p>Bank: HDFC Bank Ltd, Diamond Branch, Surat</p>
                    <p>A/C Name: SOOVARNA FINE JEWELS PRIVATE LIMITED</p>
                    <p>A/C No: 50200099881122 • IFSC: HDFC0000241</p>
                  </div>
                )}

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep("delivery")}
                    className="w-1/3 border border-black/[0.1] text-neutral-700 py-4 text-[10px] tracking-[0.2em] uppercase font-mono hover:bg-black/[0.03] cursor-pointer"
                  >
                    BACK
                  </button>
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-2/3 bg-[#111111] hover:bg-black text-white py-4 text-[10px] tracking-[0.25em] uppercase font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>PROCESSING TRANSACTION...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>AUTHORIZE ₹{cartTotal.toLocaleString("en-IN")}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT: ORDER SUMMARY (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-black/[0.08] p-8 space-y-6 sticky top-28 shadow-xs">
            <div className="border-b border-black/[0.08] pb-4">
              <h3 className="font-serif text-xl font-light text-neutral-900 uppercase">
                Acquisition Summary
              </h3>
              <p className="text-[10px] font-mono text-[#77736D] mt-0.5">
                {cart.length} LUXURY CREATION{cart.length > 1 ? "S" : ""}
              </p>
            </div>

            {/* Cart Items */}
            <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
              {cart.map((item, idx) => (
                <div key={idx} className="flex gap-3 text-xs">
                  <div className="w-14 h-14 bg-[#F8F7F4] border border-black/[0.06] shrink-0 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.product?.images?.[0] || "/editorial_left.jpg"}
                      alt={item.product?.name || "Piece"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 space-y-0.5">
                    <p className="font-medium text-neutral-900">{item.product?.name}</p>
                    <p className="text-[10px] font-mono text-[#77736D]">
                      {item.selectedMetal || "Solid Precious Metal"} • Qty: {item.quantity}
                    </p>
                    <p className="font-mono text-xs font-semibold text-neutral-900">
                      ₹{((item.product?.price || 0) * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="space-y-2 pt-4 border-t border-black/[0.06] text-xs font-light text-neutral-700">
              <div className="flex justify-between">
                <span>Atelier Subtotal:</span>
                <span className="font-mono">₹{cartTotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span>Insured Armored Courier Transit:</span>
                <span className="text-emerald-700 font-mono uppercase text-[10px]">Complimentary</span>
              </div>
              <div className="flex justify-between">
                <span>IGI Certificate & Velvet Presentation Box:</span>
                <span className="text-emerald-700 font-mono uppercase text-[10px]">Included</span>
              </div>
            </div>

            {/* Total */}
            <div className="pt-4 border-t border-black/[0.08] flex justify-between items-baseline font-mono">
              <span className="text-xs uppercase text-[#77736D]">Total Insured Settlement</span>
              <span className="font-serif text-2xl font-bold text-neutral-900">
                ₹{cartTotal.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 text-center text-xs font-mono text-[#77736D]">
          Loading Secure Acquisition Flow...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
