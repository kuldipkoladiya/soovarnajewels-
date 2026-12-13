"use client";

import React from "react";
import { X, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full transform transition-transform duration-300">
          {/* Header */}
          <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between">
            <h2 className="text-xl font-medium text-neutral-900 tracking-wide flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-neutral-800" />
              Your Bag ({cart.reduce((sum, item) => sum + item.quantity, 0)})
            </h2>
            <button
              onClick={() => setIsCartOpen(false)}
              className="text-neutral-400 hover:text-neutral-600 transition-colors p-1"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-neutral-100">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="w-8 h-8 text-neutral-300" />
                </div>
                <p className="text-neutral-500 font-medium mb-1">Your bag is empty</p>
                <p className="text-neutral-400 text-sm mb-6">Explore our curated collections to find your spark.</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-neutral-900 text-white px-6 py-2.5 rounded-none text-sm uppercase tracking-widest hover:bg-neutral-800 transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cart.map((item, index) => (
                <div key={index} className="py-6 flex gap-4">
                  <div className="w-20 h-20 bg-neutral-50 border border-neutral-100 shrink-0 overflow-hidden relative">
                    <img
                      src={item.product?.images?.[0] || "/editorial_left.jpg"}
                      alt={item.product?.name || "Jewelry Item"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-medium text-neutral-900 leading-tight">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(index)}
                          className="text-neutral-400 hover:text-red-500 transition-colors ml-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="mt-1 text-xs text-neutral-500 space-y-0.5">
                        <p>Metal: {item.selectedMetal}</p>
                        <p>Carat: {item.selectedCarat}</p>
                        <p>Size: {item.selectedSize}</p>
                        {item.engravingText && <p>Engraving: &quot;{item.engravingText}&quot;</p>}
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-3">
                      {/* Quantity Selector */}
                      <div className="flex items-center border border-neutral-200">
                        <button
                          onClick={() => updateQuantity(index, item.quantity - 1)}
                          className="p-1.5 hover:bg-neutral-50 transition-colors"
                        >
                          <Minus className="w-3 h-3 text-neutral-600" />
                        </button>
                        <span className="px-3 text-sm text-neutral-800 font-medium select-none">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(index, item.quantity + 1)}
                          className="p-1.5 hover:bg-neutral-50 transition-colors"
                        >
                          <Plus className="w-3 h-3 text-neutral-600" />
                        </button>
                      </div>

                      {/* Price */}
                      <span className="text-sm font-semibold text-neutral-900">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Actions */}
          {cart.length > 0 && (
            <div className="border-t border-neutral-100 px-6 py-6 bg-neutral-50 space-y-4">
              <div className="flex justify-between text-base font-medium text-neutral-900">
                <span className="tracking-wide">Subtotal</span>
                <span className="font-semibold">${cartTotal.toLocaleString()}</span>
              </div>
              <p className="text-xs text-neutral-500">Shipping, taxes, and discounts calculated at checkout.</p>
              <div className="grid grid-cols-2 gap-4">
                <Link
                  href="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full text-center border border-neutral-900 py-3 text-sm uppercase tracking-wider font-medium text-neutral-950 hover:bg-neutral-100 transition-all flex items-center justify-center"
                >
                  View Cart
                </Link>
                <Link
                  href="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full text-center bg-neutral-950 py-3 text-sm uppercase tracking-wider font-medium text-white hover:bg-neutral-800 transition-all flex items-center justify-center"
                >
                  Checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
