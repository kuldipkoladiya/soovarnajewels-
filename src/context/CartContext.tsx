"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { Product } from "@/data/jewelryData";
import { cartApi } from "@/services/api";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedMetal: string;
  selectedCarat: string;
  selectedSize: string;
  engravingText?: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  isLoginOpen: boolean;
  setIsLoginOpen: (isOpen: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (isOpen: boolean) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Hydrate cart & wishlist from MongoDB-backed HTTP-only session API
  useEffect(() => {
    cartApi
      .get()
      .then((res) => {
        if (res?.success && res.data) {
          if (Array.isArray(res.data.items)) setCart(res.data.items);
          if (Array.isArray(res.data.wishlist)) setWishlist(res.data.wishlist);
        }
      })
      .catch((err) => {
        console.warn("Cart hydration notice:", err);
      });
  }, []);

  const saveCart = useCallback((newCart: CartItem[]) => {
    setCart(newCart);
    cartApi.sync({ items: newCart }).catch((err) => {
      console.warn("Cart sync warning:", err);
    });
  }, []);

  const saveWishlist = useCallback((newWishlist: string[]) => {
    setWishlist(newWishlist);
    cartApi.sync({ wishlist: newWishlist }).catch((err) => {
      console.warn("Wishlist sync warning:", err);
    });
  }, []);

  const addToCart = (item: CartItem) => {
    const existingIndex = cart.findIndex(
      (c) =>
        c.product.id === item.product.id &&
        c.selectedMetal === item.selectedMetal &&
        c.selectedCarat === item.selectedCarat &&
        c.selectedSize === item.selectedSize &&
        c.engravingText === item.engravingText
    );

    const newCart = [...cart];
    if (existingIndex > -1) {
      newCart[existingIndex] = {
        ...newCart[existingIndex],
        quantity: newCart[existingIndex].quantity + item.quantity,
      };
    } else {
      newCart.push(item);
    }
    saveCart(newCart);
    setIsCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index);
    saveCart(newCart);
  };

  const updateQuantity = (index: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(index);
      return;
    }
    const newCart = [...cart];
    newCart[index] = { ...newCart[index], quantity };
    saveCart(newCart);
  };

  const toggleWishlist = (productId: string) => {
    let newWishlist = [...wishlist];
    if (newWishlist.includes(productId)) {
      newWishlist = newWishlist.filter((id) => id !== productId);
    } else {
      newWishlist.push(productId);
    }
    saveWishlist(newWishlist);
  };

  const clearCart = useCallback(() => {
    setCart([]);
    cartApi.clear().catch((err) => {
      console.warn("Clear cart warning:", err);
    });
  }, []);

  const cartTotal = cart.reduce(
    (acc, item) => acc + (item.product?.price || 0) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
        isLoginOpen,
        setIsLoginOpen,
        isSearchOpen,
        setIsSearchOpen,
        wishlist,
        toggleWishlist,
        clearCart,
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
