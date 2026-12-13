"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND_CONFIG } from "@/data/jewelryData";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cart, setIsCartOpen, setIsLoginOpen, setIsSearchOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // On homepage with dark hero, navbar is transparent with white text when at top.
  // On ALL other pages, navbar is ALWAYS visible with luxury parchment background and dark text.
  const isHomePage = pathname === "/";
  const isLightNav = !isHomePage || isScrolled || isMenuOpen;

  const totalItems = cart ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;

  const menuItems = [
    { label: "ALL JEWELRY", href: "/collections/all-jewelry" },
    { label: "HANDCRAFTED", href: "/collections/handcrafted" },
    { label: "BRIDAL & POLKI", href: "/collections/bridal" },
    { label: "STATEMENT", href: "/collections/statement" },
    { label: "RINGS", href: "/collections/rings" },
    { label: "EARRINGS", href: "/collections/earrings" },
    { label: "CRAFT GUIDE", href: "/education" },
    { label: "ABOUT", href: "/about" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 h-[76px] md:h-[90px] flex items-center ${
          isLightNav
            ? "bg-[#F8F7F4]/95 backdrop-blur-md border-b border-black/[0.08] text-[#111111] shadow-xs"
            : "bg-gradient-to-b from-black/60 to-transparent text-white"
        }`}
      >
        <div className="max-w-[1600px] w-full mx-auto px-6 md:px-12 flex items-center justify-between h-full">
          {/* Brand Logo - Left */}
          <div className="flex items-center">
            <Link
              href="/"
              className="hover:opacity-80 transition-opacity duration-300 flex items-center"
              aria-label={BRAND_CONFIG.name}
            >
              <img
                src={isLightNav ? "/soovarna-logo.png" : "/soovarna-logo-light.png"}
                alt={BRAND_CONFIG.name}
                className="h-8 md:h-10 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Navigation Links - Center (Desktop) */}
          <nav className="hidden xl:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`relative text-[10px] tracking-[0.2em] font-medium py-1.5 group transition-colors duration-300 ${
                  isLightNav ? "text-[#111111]/85 hover:text-black" : "text-white/85 hover:text-white"
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 w-full h-[1px] transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100 ${
                  isLightNav ? "bg-[#111111]" : "bg-white"
                }`} />
              </Link>
            ))}
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center space-x-4 md:space-x-7">
            <button
              onClick={() => setIsSearchOpen(true)}
              className={`p-1.5 hover:opacity-60 transition-colors duration-300 flex items-center ${
                isLightNav ? "text-[#111111]" : "text-white"
              }`}
              title="Search Jewelry Catalog (⌘K)"
              aria-label="Search Catalog"
            >
              <Search className="w-4 h-4 stroke-[1.5]" />
            </button>

            {/* Client Login Icon Popup Trigger */}
            <button
              onClick={() => setIsLoginOpen(true)}
              className={`p-1.5 hover:opacity-60 transition-colors duration-300 flex items-center ${
                isLightNav ? "text-[#111111]" : "text-white"
              }`}
              title="Client Vault / Sign In"
              aria-label="Client Sign In"
            >
              <User className="w-4 h-4 stroke-[1.5]" />
            </button>

            {/* Shopping Bag Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className={`p-1.5 hover:opacity-60 transition-colors duration-300 relative flex items-center ${
                isLightNav ? "text-[#111111]" : "text-white"
              }`}
              title="Shopping Bag"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
              {totalItems > 0 && (
                <span className={`absolute -top-1 -right-1 text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-xs ${
                  isLightNav ? "bg-[#111111] text-white" : "bg-white text-[#111111]"
                }`}>
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Menu Trigger button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`xl:hidden p-1.5 transition-colors duration-300 flex items-center justify-center ${
                isLightNav ? "text-[#111111]" : "text-white"
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {isMenuOpen ? <X className="w-5 h-5 stroke-[1.5]" /> : <Menu className="w-5 h-5 stroke-[1.5]" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Editorial Overlay Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-[#F8F7F4] z-40 pt-[95px] px-8 flex flex-col justify-between pb-12 xl:hidden overflow-y-auto"
          >
            <div className="flex flex-col space-y-5 mt-4">
              {menuItems.map((item, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.4 }}
                  key={item.label}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="font-serif text-2xl tracking-[0.1em] text-neutral-900 hover:text-neutral-500 transition-colors"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: menuItems.length * 0.04, duration: 0.4 }}
                className="pt-4 border-t border-black/10 flex flex-col gap-3"
              >
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsSearchOpen(true);
                  }}
                  className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold text-neutral-900 py-2"
                >
                  <Search className="w-4 h-4" />
                  <span>SEARCH ATELIER CATALOG</span>
                </button>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsLoginOpen(true);
                  }}
                  className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold text-neutral-900 py-2"
                >
                  <User className="w-4 h-4" />
                  <span>CLIENT SIGN IN / VAULT</span>
                </button>
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-semibold text-neutral-900 py-2"
                >
                  <span>BESPOKE APPOINTMENT & CONTACT</span>
                </Link>
              </motion.div>
            </div>

            <div className="border-t border-black/10 pt-6 mt-8">
              <p className="text-[10px] tracking-[0.15em] text-neutral-400 uppercase">
                Surat Atelier Care & Inquiries
              </p>
              <p className="text-xs text-neutral-900 mt-1.5 font-medium">
                hello@soovarnajewels.com • +91 96384 70305
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
