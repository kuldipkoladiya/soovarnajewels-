"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/data/jewelryData";
import { Plus, Minus } from "lucide-react";

export default function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const sections = [
    {
      title: "ATELIER COLLECTIONS",
      links: [
        { label: "ALL JEWELRY", href: "/collections/all-jewelry" },
        { label: "HANDCRAFTED", href: "/collections/handcrafted" },
        { label: "BRIDAL & POLKI", href: "/collections/bridal" },
        { label: "STATEMENT RINGS", href: "/collections/rings" },
        { label: "EARRINGS", href: "/collections/earrings" },
        { label: "NECKLACES & CHOKERS", href: "/collections/necklaces" },
      ],
    },
    {
      title: "THE HOUSE",
      links: [
        { label: "OUR STORY & SURAT HERITAGE", href: "/about" },
        { label: "CRAFT & CARE GUIDE", href: "/education" },
        { label: "BESPOKE COMMISSIONS", href: "/contact" },
        { label: "CLIENT VAULT / SIGN IN", href: "/login" },
      ],
    },
    {
      title: "CLIENT CARE",
      links: [
        { label: "COMPLIMENTARY SHIPPING", href: "/education" },
        { label: "30-DAY INSPECTION", href: "/education" },
        { label: "RING SIZING GUIDE", href: "/education" },
        { label: "DIRECT WHATSAPP CONCIERGE", href: "https://wa.me/919638470305" },
      ],
    },
  ];

  return (
    <footer className="bg-[#F8F7F4] border-t border-black/[0.08] text-neutral-900 pt-12 md:pt-16 pb-10 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block hover:opacity-80 transition-opacity">
              <img
                src="/soovarna-logo.png"
                alt={BRAND_CONFIG.name}
                className="h-10 md:h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-[11px] leading-relaxed text-[#77736D] max-w-sm tracking-wider font-light">
              Crafting stories in light and precious metal. Every piece is an editorial expression of individuality, design, and timeless beauty.
            </p>
          </div>

          {/* Links Accordion / Desktop Columns */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-4">
            {sections.map((section) => (
              <div key={section.title} className="border-b border-black/[0.08] md:border-b-0 pb-4 md:pb-0">
                {/* Mobile Header */}
                <button
                  onClick={() => toggleSection(section.title)}
                  className="flex items-center justify-between w-full md:hidden py-2"
                >
                  <span className="text-[10px] tracking-[0.2em] font-medium text-neutral-900">
                    {section.title}
                  </span>
                  {openSection === section.title ? (
                    <Minus className="w-3.5 h-3.5 text-neutral-500" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-neutral-500" />
                  )}
                </button>

                {/* Desktop Title */}
                <h4 className="hidden md:block text-[10px] tracking-[0.2em] font-medium text-neutral-900 mb-6">
                  {section.title}
                </h4>

                {/* List Container */}
                <div
                  className={`space-y-3.5 md:block transition-all duration-300 overflow-hidden ${
                    openSection === section.title ? "max-h-[300px] mt-4" : "max-h-0 md:max-h-none"
                  }`}
                >
                  {section.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="block text-[11px] tracking-wider text-[#77736D] hover:text-neutral-900 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Social */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] tracking-[0.2em] font-medium text-neutral-900">
              SOCIAL
            </h4>
            <div className="space-y-3.5">
              {["INSTAGRAM", "PINTEREST", "FACEBOOK"].map((soc) => (
                <a
                  key={soc}
                  href={`https://${soc.toLowerCase()}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[11px] tracking-wider text-[#77736D] hover:text-neutral-900 transition-colors"
                >
                  {soc}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Editorial */}
        <div className="border-t border-black/[0.08] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] tracking-widest text-[#77736D]">
            © {new Date().getFullYear()} {BRAND_CONFIG.name.split(" ")[0]}. ALL RIGHTS RESERVED.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {["PRIVACY POLICY", "TERMS & CONDITIONS", "COOKIES"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                className="text-[10px] tracking-widest text-[#77736D] hover:text-neutral-900 transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
