"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, ShieldCheck, Truck, Sparkles, ArrowRight, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const [giftNote, setGiftNote] = useState("");

  return (
    <div className="bg-[#F8F7F4] text-[#111111] font-sans min-h-screen pt-24 md:pt-32 pb-24 selection:bg-[#111111] selection:text-white">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        
        {/* 1. HEADER */}
        <div className="text-center space-y-3 mb-12">
          <p className="text-[10px] md:text-[11px] tracking-[0.35em] uppercase text-[#77736D]">
            SOOVARNA ATELIER SELECTIONS
          </p>
          <h1 className="font-serif text-3xl md:text-5xl font-light tracking-[0.05em] uppercase text-neutral-900">
            YOUR SHOPPING BAG
          </h1>
          <p className="text-xs text-[#77736D] font-light">
            Review your tailored fine jewelry pieces before proceeding to insured checkout.
          </p>
        </div>

        {cart.length === 0 ? (
          /* Empty Bag State */
          <div className="max-w-xl mx-auto text-center py-20 bg-white border border-black/[0.08] p-10 space-y-6">
            <div className="w-16 h-16 bg-[#F8F7F4] border border-black/[0.06] flex items-center justify-center mx-auto text-neutral-400">
              <ShoppingBag className="w-7 h-7 stroke-[1.25]" />
            </div>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl text-neutral-900 font-light uppercase">Your Bag is Currently Empty</h2>
              <p className="text-xs text-[#77736D] font-light max-w-sm mx-auto leading-relaxed">
                Discover our handcrafted artisan rings, bridal polki sets, and statement creations to add to your bag.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/collections/all-jewelry"
                className="inline-block bg-[#111111] text-white px-8 py-3.5 text-[10px] tracking-[0.25em] uppercase font-semibold hover:bg-black transition-colors"
              >
                EXPLORE COLLECTIONS
              </Link>
            </div>
          </div>
        ) : (
          /* Active Cart Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            
            {/* Left: Cart Items Table (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              
              <div className="bg-white border border-black/[0.08]">
                {/* Header Row */}
                <div className="bg-[#F8F7F4] px-6 py-3.5 border-b border-black/[0.06] hidden sm:grid sm:grid-cols-12 text-[9px] tracking-[0.25em] uppercase font-semibold text-[#77736D]">
                  <div className="col-span-6">Creation Details</div>
                  <div className="col-span-3 text-center">Quantity</div>
                  <div className="col-span-3 text-right">Subtotal</div>
                </div>

                {/* Items List */}
                <div className="divide-y divide-black/[0.06]">
                  {cart.map((item, index) => (
                    <div key={index} className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                      
                      {/* Product Thumbnail & Details (6 cols) */}
                      <div className="col-span-6 flex gap-4">
                        <div className="w-24 h-24 bg-[#EAE8E3] border border-black/[0.06] overflow-hidden shrink-0">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-1.5 flex-1">
                          <p className="text-[9px] tracking-[0.2em] uppercase text-[#77736D]">{item.product.category}</p>
                          <h4 className="font-serif text-base text-neutral-900 font-light leading-snug">
                            <Link href={`/products/${item.product.id}`} className="hover:underline">
                              {item.product.name}
                            </Link>
                          </h4>
                          
                          <div className="text-[11px] text-[#77736D] space-y-0.5 font-light">
                            <p>Metal: <span className="text-neutral-900 font-medium">{item.selectedMetal}</span></p>
                            <p>Carat: <span className="text-neutral-900 font-medium">{item.selectedCarat}</span></p>
                            {item.selectedSize && item.selectedSize !== "Standard" && (
                              <p>Size: <span className="text-neutral-900 font-medium">{item.selectedSize}</span></p>
                            )}
                            {item.engravingText && (
                              <p className="text-amber-800">Engraving: &ldquo;{item.engravingText}&rdquo;</p>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Quantity Adjuster (3 cols) */}
                      <div className="col-span-3 flex justify-start sm:justify-center">
                        <div className="flex items-center border border-black/[0.1] bg-[#F8F7F4]">
                          <button
                            onClick={() => updateQuantity(index, item.quantity - 1)}
                            className="p-2 hover:bg-neutral-200 transition-colors text-neutral-700"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-4 text-xs font-medium text-neutral-900 select-none">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(index, item.quantity + 1)}
                            className="p-2 hover:bg-neutral-200 transition-colors text-neutral-700"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* Price & Delete Button (3 cols) */}
                      <div className="col-span-3 flex sm:flex-col items-center justify-between sm:items-end sm:justify-center gap-2">
                        <span className="text-sm font-light text-neutral-900 sm:order-1">
                          ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                        <button
                          onClick={() => removeFromCart(index)}
                          className="sm:order-2 text-neutral-400 hover:text-red-600 transition-colors p-1"
                          title="Remove piece"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              </div>

              {/* Complimentary Gift Packaging & Notes */}
              <div className="bg-white border border-black/[0.08] p-6 space-y-3">
                <div className="flex items-center gap-2 text-neutral-900">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <label htmlFor="giftNote" className="text-[10px] tracking-[0.2em] uppercase font-semibold">
                    COMPLIMENTARY BESPOKE GIFT BOX & ATELIER NOTE
                  </label>
                </div>
                <textarea
                  id="giftNote"
                  rows={3}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Include a handwritten message or delivery request (e.g. discreet packaging for engagement proposals)..."
                  className="w-full bg-[#F8F7F4] border border-black/[0.08] p-3 text-xs font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900 leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <Link
                  href="/collections/all-jewelry"
                  className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase font-semibold text-neutral-800 hover:text-black transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>CONTINUE SHOPPING</span>
                </Link>
              </div>

            </div>

            {/* Right: Sticky Order Summary (4 cols) */}
            <div className="lg:col-span-4 bg-white border border-black/[0.08] p-8 space-y-6 lg:sticky lg:top-32">
              <div className="border-b border-black/[0.06] pb-4">
                <p className="text-[9px] tracking-[0.3em] uppercase text-[#77736D]">CHECKOUT BREAKDOWN</p>
                <h3 className="font-serif text-2xl font-light text-neutral-900 mt-1 uppercase">
                  ORDER SUMMARY
                </h3>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between text-neutral-600 font-light">
                  <span>Atelier Subtotal</span>
                  <span className="text-neutral-900 font-medium">₹{cartTotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-neutral-600 font-light">
                  <span>Armored Insured Transit</span>
                  <span className="text-emerald-700 font-medium">Complimentary</span>
                </div>
                <div className="flex justify-between text-neutral-600 font-light">
                  <span>IGI Certification Papers</span>
                  <span className="text-emerald-700 font-medium">Included</span>
                </div>
                <div className="flex justify-between text-neutral-600 font-light">
                  <span>Applicable GST / Taxes</span>
                  <span className="text-neutral-900 font-medium">Calculated at Step 2</span>
                </div>

                <hr className="border-black/[0.06] my-4" />

                <div className="flex justify-between items-baseline pt-1">
                  <span className="text-xs uppercase tracking-wider font-semibold text-neutral-900">Total</span>
                  <span className="text-2xl font-light text-neutral-900">
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-black/[0.06]">
                <Link
                  href="/checkout"
                  className="w-full bg-[#111111] hover:bg-black text-white py-4 text-[10px] tracking-[0.25em] uppercase font-semibold transition-all shadow-xs flex items-center justify-center gap-2 text-center"
                >
                  <span>PROCEED TO SECURE CHECKOUT</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <a
                  href={`https://wa.me/919638470305?text=Hello Soovarna! I have ${cart.length} items in my cart totaling ₹${cartTotal.toLocaleString("en-IN")}. I would like to order directly with a consultant.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border border-black/[0.15] hover:bg-black/[0.02] text-[#111111] py-3 text-[10px] tracking-[0.2em] uppercase font-semibold transition-colors flex items-center justify-center gap-2 text-center"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-green-600" />
                  <span>ASSISTED WHATSAPP CHECKOUT</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="pt-4 border-t border-black/[0.06] space-y-2 text-[10px] text-[#77736D] font-light">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-neutral-800 shrink-0" />
                  <span>30-Day Money-Back Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-3.5 h-3.5 text-neutral-800 shrink-0" />
                  <span>Signature-Required Armored Delivery</span>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
