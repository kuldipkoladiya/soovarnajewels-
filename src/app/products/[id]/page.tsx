"use client";

import React, { useState, use, useMemo, useEffect } from "react";
import Link from "next/link";
import { Star, Heart, Check, HelpCircle, MessageSquare, ShieldCheck, Truck, RefreshCw, Sparkles, ChevronRight, X, Ruler } from "lucide-react";
import { Product } from "@/data/jewelryData";
import { useCart } from "@/context/CartContext";
import { productApi } from "@/services/api";
import ProductCard from "@/components/ProductCard";
import { motion, AnimatePresence } from "framer-motion";

interface PageProps {
  params: Promise<{ id: string }>;
}

const METAL_DETAILS: { [key: string]: { color: string; label: string; desc: string } } = {
  "Antique Gold Finish": { color: "bg-[#E6CF8B] border-[#B8922E]", label: "Antique Gold Finish", desc: "Warm vintage micron-plated gold tone with a soft hand-burnished sheen." },
  "22K Micron Gold Finish": { color: "bg-[#F3E5AB] border-[#D4AF37]", label: "22K Micron Gold Finish", desc: "Lustrous golden finish sealed for lasting tarnish resistance." },
  "Rose Gold Tone": { color: "bg-[#FAD6C3] border-[#E8A598]", label: "Rose Gold Tone", desc: "Warm blush-toned artisan plating for modern elegance." },
  "Rhodium Silver Tone": { color: "bg-[#EAEAEA] border-[#CCCCCC]", label: "Rhodium Silver Tone", desc: "Bright mirror-finish rhodium-toned plating for cool brilliance." },
  "Oxidised Heritage": { color: "bg-[#A8A49E] border-[#6E6A63]", label: "Oxidised Heritage", desc: "Traditional darkened artisan patina highlighting intricate carvings." },
  "Polki & Kundan": { color: "bg-[#F6EFE2] border-[#C9A96E]", label: "Polki & Kundan", desc: "Hand-set festive kundan and polki glass artistry." },
};

export default function ProductDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { addToCart, toggleWishlist, wishlist, setIsCartOpen } = useCart();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // States
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedMetal, setSelectedMetal] = useState("Antique Gold Finish");
  const [selectedCarat, setSelectedCarat] = useState("Standard");
  const [selectedSize, setSelectedSize] = useState("");
  const [hasEngraving, setHasEngraving] = useState(false);
  const [engravingText, setEngravingText] = useState("");
  const [validationError, setValidationError] = useState("");
  const [addedMessage, setAddedMessage] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"craft" | "grading" | "shipping">("craft");

  useEffect(() => {
    setLoading(true);
    // Fetch product details directly from Backend REST API
    productApi
      .getById(id)
      .then((res) => {
        if (res && res.data) {
          const prodData = res.data;
          setProduct(prodData);
          if (prodData.metals && prodData.metals.length > 0) {
            setSelectedMetal(prodData.metals[0]);
          }
          if (prodData.carats && prodData.carats.length > 0) {
            setSelectedCarat(prodData.carats[0]);
          }
        }
      })
      .catch(async () => {
        // Fallback search through getAll if id is slug
        try {
          const allRes = await productApi.getAll();
          if (allRes && allRes.data) {
            const found = allRes.data.find((p: any) => p.id === id || p.customId === id || p._id === id);
            if (found) {
              setProduct(found);
              if (found.metals?.length) setSelectedMetal(found.metals[0]);
              if (found.carats?.length) setSelectedCarat(found.carats[0]);
            }
          }
        } catch (e) {
          console.warn("Fallback product lookup failed:", e);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    // Fetch related pieces from Backend API
    productApi
      .getAll()
      .then((res) => {
        if (res && res.data) {
          const others = res.data.filter((p: any) => p.id !== id && p.customId !== id && p._id !== id);
          setRelatedProducts(others.slice(0, 4));
        }
      })
      .catch((e) => console.warn("Related products fetch error:", e));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center pt-24 px-6 text-center font-sans">
        <div className="bg-white border border-black/[0.08] p-12 max-w-lg w-full space-y-4">
          <Sparkles className="w-8 h-8 text-[#77736D] mx-auto animate-spin" />
          <h2 className="font-serif text-2xl font-light text-neutral-900 uppercase">LOADING PIECE DETAILS</h2>
          <p className="text-xs text-[#77736D] font-light">Retrieving certified atelier specifications from backend...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center pt-24 px-6 text-center font-sans">
        <div className="bg-white border border-black/[0.08] p-12 max-w-lg w-full space-y-6">
          <Sparkles className="w-8 h-8 text-[#77736D] mx-auto" />
          <h2 className="font-serif text-3xl font-light text-neutral-900 uppercase">PIECE NOT FOUND</h2>
          <p className="text-xs text-[#77736D] font-light leading-relaxed">
            The jewelry archive creation you are seeking is currently unavailable or has been archived.
          </p>
          <Link
            href="/collections/all-jewelry"
            className="inline-block bg-[#111111] text-white px-8 py-3.5 text-[10px] tracking-[0.25em] uppercase font-semibold hover:bg-black transition-colors"
          >
            EXPLORE COLLECTIONS
          </Link>
        </div>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToBag = () => {
    // Check if ring size is needed
    if (product.category.toLowerCase().includes("ring") && !selectedSize) {
      setValidationError("Please select your desired US Ring Size.");
      return;
    }
    setValidationError("");

    addToCart({
      product,
      quantity: 1,
      selectedMetal,
      selectedCarat,
      selectedSize: selectedSize || "Standard",
      engravingText: hasEngraving && engravingText ? engravingText : undefined,
    });

    setAddedMessage(true);
    setIsCartOpen(true);
    setTimeout(() => setAddedMessage(false), 4000);
  };

  // WhatsApp concierge prefill generator
  const generateWhatsAppLink = () => {
    const text = `Hello Soovarna Atelier! I am interested in customizing this piece:
- Creation: ${product.name} (₹${product.price.toLocaleString("en-IN")})
- Finish / Tone: ${selectedMetal}
- Variant / Size: ${selectedCarat}
- Ring Size: ${selectedSize || "Consultation needed"}
${hasEngraving && engravingText ? `- Custom Note: "${engravingText}"` : ""}
Please share availability, live photos, and dispatch timeline. Thank you!`;
    return `https://wa.me/919638470305?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-[#F8F7F4] text-[#111111] font-sans min-h-screen pt-24 md:pt-32 pb-24 selection:bg-[#111111] selection:text-white">
      
      {/* 1. BREADCRUMB STRIP */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 mb-8">
        <div className="flex items-center space-x-2 text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[#77736D]">
          <Link href="/" className="hover:text-black transition-colors">ATELIER</Link>
          <span>/</span>
          <Link href={`/collections/${product.category.toLowerCase()}`} className="hover:text-black transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-black font-medium">{product.name}</span>
        </div>
      </div>

      {/* 2. MAIN PDP PRODUCT GRID */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Media Gallery (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Primary High-Res Frame */}
            <div className="aspect-[4/4.5] md:aspect-[4/4] w-full bg-[#EAE8E3] border border-black/[0.06] overflow-hidden relative group">
              <img
                src={product.images[selectedImageIdx] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
              />

              {/* Top badges */}
              <div className="absolute top-5 left-5 flex flex-col gap-2 z-10">
                <span className="bg-white/90 backdrop-blur-md px-3 py-1 text-[8px] tracking-[0.25em] uppercase text-[#111111] font-medium border border-black/[0.06]">
                  {product.category}
                </span>
                <span className="bg-[#111111]/90 backdrop-blur-md px-3 py-1 text-[8px] tracking-[0.25em] uppercase text-amber-200 font-medium">
                  HANDCRAFTED
                </span>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-5 right-5 z-10 bg-white/90 hover:bg-white p-3 backdrop-blur-md shadow-xs hover:scale-110 transition-all text-neutral-700"
                aria-label="Add to Wishlist"
              >
                <Heart className={`w-4 h-4 transition-colors ${isWishlisted ? "fill-red-500 text-red-500" : "text-neutral-700 hover:text-black"}`} />
              </button>
            </div>

            {/* Thumbnail Strip */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`aspect-square bg-[#EAE8E3] border overflow-hidden transition-all ${
                      idx === selectedImageIdx ? "border-[#111111] ring-1 ring-[#111111]" : "border-black/[0.08] hover:border-black/30"
                    }`}
                  >
                    <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Quality Assurance Strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-black/[0.06] text-center">
              <div className="p-4 bg-white/60 border border-black/[0.04] space-y-1">
                <ShieldCheck className="w-4 h-4 mx-auto text-neutral-800" />
                <p className="text-[9px] tracking-[0.2em] uppercase font-semibold text-neutral-900">Skin-Friendly</p>
                <p className="text-[10px] text-[#77736D] font-light">Nickel-free &amp; anti-tarnish</p>
              </div>

              <div className="p-4 bg-white/60 border border-black/[0.04] space-y-1">
                <Truck className="w-4 h-4 mx-auto text-neutral-800" />
                <p className="text-[9px] tracking-[0.2em] uppercase font-semibold text-neutral-900">Pan-India Delivery</p>
                <p className="text-[10px] text-[#77736D] font-light">Tamper-proof secure box</p>
              </div>

              <div className="p-4 bg-white/60 border border-black/[0.04] space-y-1">
                <RefreshCw className="w-4 h-4 mx-auto text-neutral-800" />
                <p className="text-[9px] tracking-[0.2em] uppercase font-semibold text-neutral-900">Hand-Finished</p>
                <p className="text-[10px] text-[#77736D] font-light">Artisan quality checked</p>
              </div>
            </div>

          </div>

          {/* Right Column: Customizer & Order Configurator (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-black/[0.08] p-8 md:p-10 space-y-8">
            
            {/* Title & Reviews */}
            <div className="space-y-2">
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#77736D]">
                SURAT ATELIER MASTERWORK
              </p>
              <h1 className="font-serif text-3xl md:text-4xl font-light text-neutral-900 tracking-wide uppercase leading-tight">
                {product.name}
              </h1>

              <div className="flex items-center gap-2 pt-1">
                <div className="flex items-center text-amber-600">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-neutral-800">{product.rating}</span>
                <span className="text-xs text-[#77736D]">({product.reviewsCount} verified reviews)</span>
              </div>
            </div>

            {/* Price Tag */}
            <div className="space-y-2 pb-6 border-b border-black/[0.06]">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl font-light text-neutral-900">
                  ₹{product.price.toLocaleString("en-IN")}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-lg text-[#77736D] line-through font-light">
                      ₹{product.originalPrice.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[10px] tracking-[0.18em] uppercase font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1">
                      {product.discountPercent ||
                        Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}
                      % OFF • SAVE ₹{(product.originalPrice - product.price).toLocaleString("en-IN")}
                    </span>
                  </>
                )}
              </div>
              <span className="block text-[10px] tracking-[0.2em] uppercase text-[#77736D]">
                INCLUSIVE OF ALL TAXES
              </span>
            </div>

            {/* CONFIGURATOR CONTROLS */}
            <div className="space-y-6">
              
              {/* Option 1: Metal Choice */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium">
                    1. Finish &amp; Tone:
                  </span>
                  <span className="text-neutral-900 font-semibold">{selectedMetal}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {product.metals.map((metal) => {
                    const detail = METAL_DETAILS[metal] || { color: "bg-neutral-200 border-neutral-300", label: metal, desc: "" };
                    const isSelected = selectedMetal === metal;
                    return (
                      <button
                        key={metal}
                        onClick={() => setSelectedMetal(metal)}
                        className={`p-3 text-left border transition-all flex items-center gap-3 ${
                          isSelected
                            ? "border-neutral-950 bg-[#F8F7F4] ring-1 ring-neutral-950"
                            : "border-black/[0.08] hover:border-black/30 bg-white"
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full border ${detail.color} shrink-0`} />
                        <span className="text-xs font-medium text-neutral-900 truncate">{metal}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Option 2: Size / Variant Selection */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium">
                    2. Variant / Fit:
                  </span>
                  <span className="text-neutral-900 font-semibold">{selectedCarat}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.carats.map((carat) => (
                    <button
                      key={carat}
                      onClick={() => setSelectedCarat(carat)}
                      className={`px-5 py-2.5 text-xs font-medium tracking-wider uppercase transition-all ${
                        selectedCarat === carat
                          ? "bg-[#111111] text-white shadow-xs"
                          : "bg-neutral-50 border border-black/[0.08] text-neutral-800 hover:border-black"
                      }`}
                    >
                      {carat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 3: Ring Sizing */}
              {product.category.toLowerCase().includes("ring") && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium">
                      3. US Ring Size:
                    </span>
                    <button
                      onClick={() => setIsSizeGuideOpen(true)}
                      className="text-[10px] tracking-[0.1em] uppercase text-neutral-800 underline hover:text-black flex items-center gap-1 font-medium"
                    >
                      <Ruler className="w-3 h-3" /> Size Guide
                    </button>
                  </div>

                  <select
                    value={selectedSize}
                    onChange={(e) => {
                      setSelectedSize(e.target.value);
                      if (validationError) setValidationError("");
                    }}
                    className={`w-full bg-[#F8F7F4] border py-3 px-4 text-xs font-light text-neutral-900 uppercase tracking-wider focus:outline-none focus:border-neutral-900 cursor-pointer ${
                      validationError ? "border-red-500 ring-1 ring-red-500" : "border-black/[0.1]"
                    }`}
                  >
                    <option value="">Select your US Ring Size...</option>
                    {["US 4.0", "US 4.5", "US 5.0", "US 5.5", "US 6.0", "US 6.5", "US 7.0", "US 7.5", "US 8.0", "US 8.5", "US 9.0", "US 9.5", "US 10.0"].map((sz) => (
                      <option key={sz} value={sz}>{sz}</option>
                    ))}
                  </select>
                  {validationError && (
                    <p className="text-[11px] text-red-600 font-medium">{validationError}</p>
                  )}
                </div>
              )}

              {/* Option 4: Complimentary Engraving */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-medium">
                    4. Bespoke Engraving:
                  </span>
                  <span className="text-[10px] tracking-[0.1em] uppercase text-amber-700 font-semibold">Complimentary</span>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => { setHasEngraving(false); setEngravingText(""); }}
                    className={`flex-1 py-2.5 text-[10px] tracking-[0.2em] uppercase font-medium border transition-all ${
                      !hasEngraving ? "bg-[#111111] text-white border-[#111111]" : "bg-neutral-50 border-black/[0.08] text-neutral-700"
                    }`}
                  >
                    NO ENGRAVING
                  </button>
                  <button
                    onClick={() => setHasEngraving(true)}
                    className={`flex-1 py-2.5 text-[10px] tracking-[0.2em] uppercase font-medium border transition-all ${
                      hasEngraving ? "bg-[#111111] text-white border-[#111111]" : "bg-neutral-50 border-black/[0.08] text-neutral-700"
                    }`}
                  >
                    ADD ENGRAVING
                  </button>
                </div>

                {hasEngraving && (
                  <div className="space-y-2 pt-2 animate-fade-in">
                    <input
                      type="text"
                      placeholder="e.g. FOREVER 2026 (Max 15 characters)"
                      maxLength={15}
                      value={engravingText}
                      onChange={(e) => setEngravingText(e.target.value)}
                      className="w-full bg-[#F8F7F4] border border-black/[0.1] py-2.5 px-4 text-xs font-light text-neutral-900 tracking-widest placeholder:text-neutral-400 focus:outline-none focus:border-neutral-900"
                    />
                    <p className="text-[9px] text-[#77736D] uppercase tracking-wider">
                      Laser-inscribed on the inner band by our Surat jewelers.
                    </p>
                  </div>
                )}
              </div>

            </div>

            {/* ACTION BUTTONS */}
            <div className="space-y-3 pt-4 border-t border-black/[0.06]">
              <button
                onClick={handleAddToBag}
                className="w-full bg-[#111111] hover:bg-black text-white py-4 text-[10px] tracking-[0.25em] uppercase font-semibold transition-all shadow-xs active:scale-[0.99] flex items-center justify-center gap-2"
              >
                <span>ADD PIECE TO SHOPPING BAG</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full border border-black/[0.2] hover:bg-black/[0.02] text-[#111111] py-3.5 text-[10px] tracking-[0.25em] uppercase font-semibold transition-colors flex items-center justify-center gap-2 text-center"
              >
                <MessageSquare className="w-3.5 h-3.5 text-green-600" />
                <span>ORDER / CUSTOMIZE ON WHATSAPP</span>
              </a>

              {addedMessage && (
                <div className="bg-green-50 border border-green-200 text-green-800 text-xs py-3 px-4 text-center font-medium animate-fade-in">
                  Piece added to your shopping bag. Opening drawer...
                </div>
              )}
            </div>

            {/* SPECIFICATIONS LIST */}
            <div className="pt-4 border-t border-black/[0.06] space-y-3">
              <p className="text-[10px] tracking-[0.2em] uppercase font-semibold text-neutral-900">TECHNICAL SPECIFICATIONS</p>
              <div className="divide-y divide-black/[0.04] text-xs">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k} className="py-2 flex justify-between">
                    <span className="text-[#77736D] font-light">{k}</span>
                    <span className="text-neutral-900 font-medium">{v}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* 3. EDITORIAL NARRATIVE & CERTIFICATION TABS */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mt-24">
        <div className="bg-white border border-black/[0.08] p-8 md:p-14">
          
          {/* Tab buttons */}
          <div className="flex border-b border-black/[0.08] mb-8 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab("craft")}
              className={`pb-4 text-xs tracking-[0.2em] uppercase font-medium transition-all relative whitespace-nowrap ${
                activeTab === "craft" ? "text-neutral-900 font-semibold" : "text-neutral-400 hover:text-neutral-700"
              }`}
            >
              CRAFTSMANSHIP & STORY
              {activeTab === "craft" && (
                <motion.div layoutId="tabUnderline" className="absolute bottom-0 inset-x-0 h-[2px] bg-neutral-900" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("grading")}
              className={`ml-8 pb-4 text-xs tracking-[0.2em] uppercase font-medium transition-all relative whitespace-nowrap ${
                activeTab === "grading" ? "text-neutral-900 font-semibold" : "text-neutral-400 hover:text-neutral-700"
              }`}
            >
              ARTISAN STANDARDS &amp; CARE
              {activeTab === "grading" && (
                <motion.div layoutId="tabUnderline" className="absolute bottom-0 inset-x-0 h-[2px] bg-neutral-900" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("shipping")}
              className={`ml-8 pb-4 text-xs tracking-[0.2em] uppercase font-medium transition-all relative whitespace-nowrap ${
                activeTab === "shipping" ? "text-neutral-900 font-semibold" : "text-neutral-400 hover:text-neutral-700"
              }`}
            >
              INSURED SHIPPING & RETURNS
              {activeTab === "shipping" && (
                <motion.div layoutId="tabUnderline" className="absolute bottom-0 inset-x-0 h-[2px] bg-neutral-900" />
              )}
            </button>
          </div>

          {/* Tab Content */}
          <div className="text-sm font-light text-neutral-700 leading-relaxed max-w-4xl space-y-4">
            {activeTab === "craft" && (
              <div className="space-y-4 animate-fade-in">
                <h3 className="font-serif text-2xl text-neutral-900 font-normal">Handcrafted Form &amp; Surat Heritage</h3>
                <p>
                  {product.description}
                </p>
                <p>
                  Handcrafted inside our Surat atelier, this piece combines meticulous hand-finishing, skin-friendly micron plating, and radiant stone setting for effortless wear.
                </p>
              </div>
            )}

            {activeTab === "grading" && (
              <div className="space-y-4 animate-fade-in">
                <h3 className="font-serif text-2xl text-neutral-900 font-normal">Craftsmanship &amp; Care Standards</h3>
                <p>
                  Every Soovarna handcrafted piece undergoes multi-stage anti-tarnish sealing and hand inspection. Keep away from direct perfume and moisture, and store in the provided soft pouch after wear.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 bg-[#F8F7F4] border border-black/[0.04]">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-semibold">PLATING</p>
                    <p className="text-base font-serif text-neutral-900 mt-1">Tarnish-Resistant Micron</p>
                  </div>
                  <div className="p-4 bg-[#F8F7F4] border border-black/[0.04]">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-semibold">COMFORT</p>
                    <p className="text-base font-serif text-neutral-900 mt-1">Nickel-Free &amp; Lightweight</p>
                  </div>
                  <div className="p-4 bg-[#F8F7F4] border border-black/[0.04]">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#77736D] font-semibold">FINISH</p>
                    <p className="text-base font-serif text-neutral-900 mt-1">Hand-Polished Artisanal</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="space-y-4 animate-fade-in">
                <h3 className="font-serif text-2xl text-neutral-900 font-normal">Pan-India Tracked Dispatch</h3>
                <p>
                  Every Soovarna order is packed in a cushioned protective box and shipped across India with live tracking updates. Delivery typically takes 3–6 business days.
                </p>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 4. CURATED RECOMMENDATIONS: "YOU MAY ALSO ADMIRE" */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mt-24">
        <div className="text-center space-y-2 mb-12">
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#77736D]">CURATED SELECTIONS</p>
          <h2 className="font-serif text-2xl md:text-4xl font-light text-neutral-900">
            YOU MAY ALSO ADMIRE
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((prod, idx) => (
            <ProductCard key={prod.id} product={prod} idx={idx} />
          ))}
        </div>
      </section>

      {/* 5. SIZE GUIDE MODAL */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-black/[0.1] max-w-lg w-full p-8 relative space-y-6 shadow-2xl"
            >
              <button
                onClick={() => setIsSizeGuideOpen(false)}
                className="absolute top-6 right-6 p-2 text-neutral-500 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <p className="text-[9px] tracking-[0.25em] uppercase text-[#77736D]">ATELIER MEASUREMENT</p>
                <h3 className="font-serif text-2xl font-light text-neutral-900 uppercase">US RING SIZE CHART</h3>
              </div>

              <div className="border border-black/[0.08] divide-y divide-black/[0.06] text-xs">
                <div className="grid grid-cols-3 p-2.5 bg-[#F8F7F4] font-semibold text-[#77736D] uppercase text-[9px] tracking-wider">
                  <span>US Size</span>
                  <span>Inside Diameter</span>
                  <span>Circumference</span>
                </div>
                <div className="grid grid-cols-3 p-2.5"><span>US 5.0</span><span>15.7 mm</span><span>49.3 mm</span></div>
                <div className="grid grid-cols-3 p-2.5"><span>US 6.0</span><span>16.5 mm</span><span>51.9 mm</span></div>
                <div className="grid grid-cols-3 p-2.5"><span>US 7.0</span><span>17.3 mm</span><span>54.4 mm</span></div>
                <div className="grid grid-cols-3 p-2.5"><span>US 8.0</span><span>18.1 mm</span><span>57.0 mm</span></div>
                <div className="grid grid-cols-3 p-2.5"><span>US 9.0</span><span>18.9 mm</span><span>59.5 mm</span></div>
              </div>

              <p className="text-[11px] text-[#77736D] font-light leading-relaxed">
                Need a complimentary ring sizer delivered to your home? Message our WhatsApp concierge and we will dispatch a sizing ring kit directly to your doorstep.
              </p>

              <button
                onClick={() => setIsSizeGuideOpen(false)}
                className="w-full bg-[#111111] text-white py-3 text-[10px] tracking-[0.2em] uppercase font-semibold hover:bg-black"
              >
                CLOSE GUIDE
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
