"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, ArrowRight, Sparkles, Star, Tag, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/data/jewelryData";
import { useCart } from "@/context/CartContext";
import { productApi } from "@/services/api";
import ComingSoonState from "@/components/ComingSoonState";

const POPULAR_SEARCHES = [
  "Handcrafted Jewelry",
  "Bridal & Polki Sets",
  "Everyday Statement",
  "Statement Rings",
  "Artisan Bracelets",
  "Kundan Choker",
  "Pearl Drops",
  "Antique Finish",
];

const SUGGESTED_CATEGORIES = [
  { label: "Handcrafted", slug: "handcrafted" },
  { label: "Bridal & Polki", slug: "bridal" },
  { label: "Statement", slug: "statement" },
  { label: "Rings", slug: "rings" },
  { label: "Bracelets", slug: "bracelets" },
  { label: "Earrings", slug: "earrings" },
];

export default function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useCart();
  const [query, setQuery] = useState("");
  const [productsList, setProductsList] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Load products from backend for real-time live search
  useEffect(() => {
    productApi
      .getAll()
      .then((res) => {
        if (res && res.data) {
          setProductsList(res.data);
        }
      })
      .catch((e) => console.warn("SearchModal products fetch warning:", e));
  }, []);

  // Focus on input when opened
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isSearchOpen]);

  // Global keydown for Cmd+K and Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      }
      if (e.key === "Escape" && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  // Live filter results from backend data
  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return productsList.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.metals?.some((m) => m.toLowerCase().includes(q)) ||
        (p.specs && Object.values(p.specs).some((spec) => spec.toLowerCase().includes(q)))
      );
    });
  }, [query, productsList]);

  const handleSelectProduct = (productId: string) => {
    setIsSearchOpen(false);
    router.push(`/products/${productId}`);
  };

  const handleSelectCategory = (categorySlug: string) => {
    setIsSearchOpen(false);
    router.push(`/collections/${categorySlug}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsSearchOpen(false);
      router.push(`/products?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 font-sans">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: -25, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -25, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl bg-white border border-black/[0.1] shadow-2xl overflow-hidden z-10 max-h-[85vh] flex flex-col"
          >
            
            {/* Search Header Form */}
            <form onSubmit={handleSubmit} className="relative border-b border-black/[0.08] p-4 md:p-6 bg-[#F8F7F4] flex items-center gap-4">
              <Search className="w-5 h-5 text-neutral-400 shrink-0 ml-1" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH HANDCRAFTED RINGS, BRIDAL SETS, EARRINGS..."
                className="w-full bg-transparent text-sm md:text-base font-light text-neutral-900 placeholder:text-neutral-400 focus:outline-none tracking-wider uppercase"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="p-1.5 text-neutral-400 hover:text-black transition-colors"
                  aria-label="Clear query"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="p-2 text-neutral-500 hover:text-black transition-colors border-l border-black/[0.08] pl-4"
                aria-label="Close search modal"
              >
                <X className="w-5 h-5" />
              </button>
            </form>

            {/* Content Area */}
            <div className="overflow-y-auto p-6 md:p-8 space-y-8 flex-1">
              
              {/* If search query entered */}
              {query.trim() ? (
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-black/[0.06]">
                    <span className="text-[10px] tracking-[0.25em] uppercase text-[#77736D] font-medium">
                      SEARCH RESULTS ({searchResults.length})
                    </span>
                    {searchResults.length > 0 && (
                      <Link
                        href={`/products`}
                        onClick={() => setIsSearchOpen(false)}
                        className="text-[10px] tracking-[0.15em] uppercase text-neutral-800 underline hover:text-black font-medium"
                      >
                        VIEW FULL CATALOG
                      </Link>
                    )}
                  </div>

                  {searchResults.length === 0 ? (
                    <ComingSoonState
                      compact
                      selectionLabel={query.trim().toUpperCase()}
                      onReset={() => setQuery("")}
                      resetLabel="CLEAR SEARCH"
                    />
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {searchResults.map((prod) => (
                        <div
                          key={prod.id}
                          onClick={() => handleSelectProduct(prod.id)}
                          className="group flex gap-4 p-3 bg-[#F8F7F4] hover:bg-[#F0EFEA] border border-black/[0.04] transition-all cursor-pointer items-center"
                        >
                          <div className="w-16 h-16 bg-[#EAE8E3] border border-black/[0.06] overflow-hidden shrink-0">
                            <img
                              src={prod.images[0]}
                              alt={prod.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <div className="flex-1 min-w-0 space-y-0.5">
                            <span className="text-[8px] tracking-[0.2em] uppercase text-[#77736D]">{prod.category}</span>
                            <h4 className="font-serif text-sm text-neutral-900 font-medium truncate group-hover:text-[#77736D] transition-colors">
                              {prod.name}
                            </h4>
                            <div className="flex items-center justify-between pt-1">
                              <div className="flex items-baseline gap-1.5">
                                <span className="text-xs font-medium text-neutral-900">₹{prod.price.toLocaleString("en-IN")}</span>
                                {prod.originalPrice && prod.originalPrice > prod.price && (
                                  <span className="text-[10px] text-[#77736D] line-through">₹{prod.originalPrice.toLocaleString("en-IN")}</span>
                                )}
                              </div>
                              <span className="text-[9px] tracking-wider uppercase text-neutral-500">
                                {prod.originalPrice && prod.originalPrice > prod.price
                                  ? `${prod.discountPercent || Math.round(((prod.originalPrice - prod.price) / prod.originalPrice) * 100)}% OFF`
                                  : prod.carats[0]}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                /* Default view when search is empty */
                <div className="space-y-8">
                  
                  {/* Trending & Popular Searches */}
                  <div className="space-y-3">
                    <p className="text-[9px] tracking-[0.25em] uppercase text-[#77736D] font-medium flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                      <span>POPULAR ATELIER SEARCHES</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR_SEARCHES.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setQuery(item)}
                          className="px-3.5 py-1.5 bg-[#F8F7F4] hover:bg-[#111111] hover:text-white border border-black/[0.06] text-xs font-light text-neutral-800 tracking-wider transition-all"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Explore by Category */}
                  <div className="space-y-3 pt-4 border-t border-black/[0.06]">
                    <p className="text-[9px] tracking-[0.25em] uppercase text-[#77736D] font-medium">
                      EXPLORE SIGNATURE COLLECTIONS
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {SUGGESTED_CATEGORIES.map((cat) => (
                        <button
                          key={cat.slug}
                          type="button"
                          onClick={() => handleSelectCategory(cat.slug)}
                          className="p-3 bg-[#F8F7F4] hover:bg-neutral-900 hover:text-white border border-black/[0.04] text-left text-xs font-medium uppercase tracking-wider transition-all flex items-center justify-between group"
                        >
                          <span>{cat.label}</span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Featured Solitaires */}
                  <div className="space-y-3 pt-4 border-t border-black/[0.06]">
                    <p className="text-[9px] tracking-[0.25em] uppercase text-[#77736D] font-medium">
                      FEATURED CURATIONS
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {productsList.slice(0, 2).map((prod) => (
                        <div
                          key={prod.id}
                          onClick={() => handleSelectProduct(prod.id)}
                          className="group flex gap-3 p-3 bg-[#F8F7F4] hover:bg-[#F0EFEA] border border-black/[0.04] transition-all cursor-pointer items-center"
                        >
                          <div className="w-14 h-14 bg-[#EAE8E3] overflow-hidden shrink-0">
                            <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-serif text-xs text-neutral-900 font-medium truncate">{prod.name}</h5>
                            <div className="flex items-baseline gap-2 mt-0.5">
                              <p className="text-xs text-neutral-900 font-medium">₹{prod.price.toLocaleString("en-IN")}</p>
                              {prod.originalPrice && prod.originalPrice > prod.price && (
                                <p className="text-[10px] text-[#77736D] line-through">₹{prod.originalPrice.toLocaleString("en-IN")}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>

            {/* Modal Footer */}
            <div className="bg-[#F8F7F4] border-t border-black/[0.06] p-3 px-6 text-center text-[10px] text-[#77736D] tracking-wider uppercase flex items-center justify-between">
              <span>Press <kbd className="bg-white px-1.5 py-0.5 border border-black/[0.1] font-mono text-[9px]">ESC</kbd> to close</span>
              <span>Direct Surat Atelier Search</span>
            </div>

          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
