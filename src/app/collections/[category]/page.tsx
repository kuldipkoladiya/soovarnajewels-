"use client";

import React, { useState, useEffect, use, useMemo } from "react";
import Link from "next/link";
import { Heart, Grid2X2, Grid3X3, LayoutGrid, Star, ArrowRight, SlidersHorizontal, ChevronDown, Check, Sparkles, Gem, Shield } from "lucide-react";
import { PRODUCTS, CATEGORIES, BRAND_CONFIG, Product } from "@/data/jewelryData";
import { productApi } from "@/services/api";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import ComingSoonState from "@/components/ComingSoonState";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";

interface PageProps {
  params: Promise<{ category: string }>;
}

const CATEGORY_META: Record<string, { title: string; subtitle: string; description: string; bannerImg: string }> = {
  handcrafted: {
    title: "HANDCRAFTED ATELIER CREATIONS",
    subtitle: "ARTISAN HAND-FINISHED",
    description: "Meticulously hand-finished jewelry crafted in Surat with rich micron plating and enduring radiance.",
    bannerImg: "/editorial_left.jpg",
  },
  statement: {
    title: "EVERYDAY STATEMENT COLLECTION",
    subtitle: "TARNISH-RESISTANT ARTISAN FINISH",
    description: "Featherweight sculptural rings, cuffs, and drop earrings engineered for effortless daily elegance.",
    bannerImg: "/earrings_product.jpg",
  },
  bridal: {
    title: "BRIDAL & POLKI ATELIER",
    subtitle: "ROYAL KUNDAN & HERITAGE",
    description: "Exquisite bridal chokers, uncut polki suites, and festive jewelry with intricate micro-detailing and rich luster.",
    bannerImg: "/001.jpg",
  },
  rings: {
    title: "STATEMENT & ARTISAN RINGS",
    subtitle: "SCULPTURAL PURITY",
    description: "Architectural silhouettes and hand-set stones crafted in rich antique gold, rose, and silver-tone finishes.",
    bannerImg: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1600&auto=format&fit=crop&q=85",
  },
  bracelets: {
    title: "ARTISAN & CUFF BRACELETS",
    subtitle: "CONTINUOUS RADIANCE",
    description: "Flowing cuffs and hand-strung bracelets engineered for graceful movement and effortless drape.",
    bannerImg: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1600&auto=format&fit=crop&q=85",
  },
  earrings: {
    title: "EARRINGS & DROP STUDS",
    subtitle: "LIGHT IN MOTION",
    description: "Framing every glance with luminous pearl drops, festive jhumkas, and hand-set detailing.",
    bannerImg: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=1600&auto=format&fit=crop&q=85",
  },
  necklaces: {
    title: "PENDANTS & CHOKERS",
    subtitle: "SCULPTED ELEGANCE",
    description: "Delicate statement pieces, bridal chokers, and layered cascades capturing pure light.",
    bannerImg: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1600&auto=format&fit=crop&q=85",
  },
  "all-jewelry": {
    title: "COMPLETE ATELIER ARCHIVE",
    subtitle: "THE FULL COLLECTION",
    description: "Explore the comprehensive catalog of handcrafted artisan jewelry from our Surat studio.",
    bannerImg: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1600&auto=format&fit=crop&q=85",
  },
  "fine-jewelry": {
    title: "SIGNATURE ARTISAN ESSENTIALS",
    subtitle: "EVERYDAY ELEGANCE",
    description: "Timeless modern classics crafted with skin-friendly, tarnish-resistant finishes for everyday wear.",
    bannerImg: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=1600&auto=format&fit=crop&q=85",
  },
  "vintage-jewelry": {
    title: "HERITAGE & VINTAGE EDITIONS",
    subtitle: "TIMELESS NOSTALGIA",
    description: "Intricate kundan settings, traditional meenakari accents, and romantic silhouettes drawn from archival sketches.",
    bannerImg: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1600&auto=format&fit=crop&q=85",
  },
  "by-designers": {
    title: "CURATED DESIGNER COLLABORATIONS",
    subtitle: "AVANT-GARDE VISIONS",
    description: "Limited-run contemporary silhouettes created in collaboration with independent jewelry artists.",
    bannerImg: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1600&auto=format&fit=crop&q=85",
  },
  "art-of-living": {
    title: "THE ART OF LIVING",
    subtitle: "OBJETS D'ART & HOME",
    description: "Exquisite keepsake boxes, vanity trays, and bespoke jewelry care treasures.",
    bannerImg: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?w=1600&auto=format&fit=crop&q=85",
  },
};

export default function CollectionPage({ params }: PageProps) {
  const { category: slug } = use(params);
  const { toggleWishlist, wishlist } = useCart();
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [cols, setCols] = useState<2 | 3 | 4>(4);
  const [sortBy, setSortBy] = useState("relevant");
  const [selectedMaterialFilter, setSelectedMaterialFilter] = useState<string>("all");
  const [priceFilter, setPriceFilter] = useState<string>("all");

  const normalizedSlug = slug.toLowerCase();

  useEffect(() => {
    setLoading(true);
    productApi
      .getAll()
      .then((res) => {
        if (res && res.data) {
          setProductsList(res.data);
        }
      })
      .catch((err) => {
        console.warn("Collection products fetch error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Find or generate category details
  const meta = CATEGORY_META[normalizedSlug] || {
    title: `${slug.replace(/-/g, " ").toUpperCase()} COLLECTION`,
    subtitle: "ATELIER ARCHIVE",
    description: "Discover handcrafted pieces fashioned with artisan plating, polki work, and signature Surat detailing.",
    bannerImg: "/editorial_left.jpg",
  };

  // Filter products
  const products = useMemo(() => {
    let list = productsList;

    // Filter by collection slug
    if (normalizedSlug === "handcrafted") {
      list = list.filter((p) => p.materialCategory === "handcrafted" || p.materialCategory === "imitation");
    } else if (normalizedSlug === "statement") {
      list = list.filter((p) => p.materialCategory === "statement");
    } else if (normalizedSlug === "bridal" || normalizedSlug === "imitation") {
      list = list.filter((p) => p.materialCategory === "bridal" || p.materialCategory === "imitation");
    } else if (["rings", "bracelets", "earrings", "necklaces"].includes(normalizedSlug)) {
      list = list.filter((p) => p.category.toLowerCase() === normalizedSlug);
    } else if (normalizedSlug === "fine-jewelry") {
      list = list.filter((p) => p.materialCategory === "handcrafted" || p.price >= 1500);
    }

    // Collection secondary filter
    if (selectedMaterialFilter !== "all") {
      list = list.filter((p) => p.materialCategory === selectedMaterialFilter);
    }

    // Filter by price
    if (priceFilter === "under-2k") {
      list = list.filter((p) => p.price < 2000);
    } else if (priceFilter === "2k-8k") {
      list = list.filter((p) => p.price >= 2000 && p.price <= 8000);
    } else if (priceFilter === "above-8k") {
      list = list.filter((p) => p.price > 8000);
    }

    // Sorting
    return [...list].sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
  }, [productsList, normalizedSlug, selectedMaterialFilter, priceFilter, sortBy]);

  const navCategories = [
    { name: "ALL JEWELRY", slug: "all-jewelry" },
    { name: "HANDCRAFTED", slug: "handcrafted" },
    { name: "BRIDAL & POLKI", slug: "bridal" },
    { name: "STATEMENT", slug: "statement" },
    { name: "RINGS", slug: "rings" },
    { name: "BRACELETS", slug: "bracelets" },
    { name: "EARRINGS", slug: "earrings" },
    { name: "NECKLACES", slug: "necklaces" },
  ];

  return (
    <div className="bg-[#F8F7F4] text-[#111111] font-sans min-h-screen pt-24 md:pt-28 pb-24 selection:bg-[#111111] selection:text-white">
      
      {/* 1. EDITORIAL HERO BANNER */}
      <section className="relative max-w-[1600px] mx-auto px-6 md:px-12 mb-12">
        <div className="relative h-[320px] md:h-[420px] w-full overflow-hidden bg-[#111111]">
          <img
            src={meta.bannerImg}
            alt={meta.title}
            className="w-full h-full object-cover opacity-60 scale-105 transition-transform duration-[2500ms] hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/40 to-transparent" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-14 text-white">
            {/* Breadcrumbs */}
            <div className="flex items-center space-x-2 text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-white/60 mb-3">
              <Link href="/" className="hover:text-white transition-colors">ATELIER</Link>
              <span>/</span>
              <Link href="/collections/all-jewelry" className="hover:text-white transition-colors">COLLECTIONS</Link>
              <span>/</span>
              <span className="text-white font-medium">{slug.replace(/-/g, " ")}</span>
            </div>

            <p className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-amber-200/90 font-light mb-2">
              {meta.subtitle}
            </p>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light tracking-[0.05em] uppercase max-w-3xl leading-tight">
              {meta.title}
            </h1>
            <p className="text-xs md:text-sm text-white/70 max-w-xl font-light leading-relaxed mt-3">
              {meta.description}
            </p>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY PILL NAVIGATION */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 mb-8">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2 border-b border-black/[0.06]">
          {navCategories.map((cat) => {
            const isActive = normalizedSlug === cat.slug;
            return (
              <Link
                key={cat.slug}
                href={`/collections/${cat.slug}`}
                className={`px-5 py-2 text-[10px] tracking-[0.25em] uppercase whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? "bg-[#111111] text-white shadow-xs"
                    : "bg-white/60 text-[#111111]/70 hover:bg-white hover:text-black border border-black/[0.06]"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* 3. FILTER & CONTROL BAR */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 mb-10">
        <div className="bg-white/80 backdrop-blur-md border border-black/[0.08] p-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left: Active Count & Filter Selectors */}
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#77736D] font-medium">
              {products.length} CREATIONS
            </span>
            <span className="h-4 w-[1px] bg-black/10 hidden sm:block" />

            {/* Collection Style Filter */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#77736D]">Style:</span>
              <select
                value={selectedMaterialFilter}
                onChange={(e) => setSelectedMaterialFilter(e.target.value)}
                className="bg-transparent border border-black/[0.1] text-xs py-1.5 px-3 uppercase tracking-wider text-[#111111] focus:outline-none focus:border-black cursor-pointer font-light"
              >
                <option value="all">All Collections</option>
                <option value="handcrafted">Handcrafted Jewelry</option>
                <option value="bridal">Bridal &amp; Polki</option>
                <option value="statement">Everyday Statement</option>
              </select>
            </div>

            {/* Price Filter */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#77736D]">Price:</span>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="bg-transparent border border-black/[0.1] text-xs py-1.5 px-3 uppercase tracking-wider text-[#111111] focus:outline-none focus:border-black cursor-pointer font-light"
              >
                <option value="all">All Price Tiers</option>
                <option value="under-2k">Under ₹2,000</option>
                <option value="2k-8k">₹2,000 – ₹8,000</option>
                <option value="above-8k">₹8,000 &amp; Above</option>
              </select>
            </div>
          </div>

          {/* Right: Layout Controls & Sorting */}
          <div className="flex items-center gap-6">
            
            {/* Grid Layout Switcher */}
            <div className="hidden lg:flex items-center gap-2 border-r border-black/10 pr-6">
              <button
                onClick={() => setCols(2)}
                className={`p-1.5 transition-colors ${cols === 2 ? "text-black bg-black/5" : "text-black/30 hover:text-black"}`}
                title="2 Large Columns"
              >
                <Grid2X2 className="w-4 h-4 stroke-[1.5]" />
              </button>
              <button
                onClick={() => setCols(3)}
                className={`p-1.5 transition-colors ${cols === 3 ? "text-black bg-black/5" : "text-black/30 hover:text-black"}`}
                title="3 Columns"
              >
                <Grid3X3 className="w-4 h-4 stroke-[1.5]" />
              </button>
              <button
                onClick={() => setCols(4)}
                className={`p-1.5 transition-colors ${cols === 4 ? "text-black bg-black/5" : "text-black/30 hover:text-black"}`}
                title="4 Compact Columns"
              >
                <LayoutGrid className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] tracking-[0.15em] uppercase text-[#77736D]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border border-black/[0.1] text-xs py-1.5 px-3 uppercase tracking-wider text-[#111111] focus:outline-none focus:border-black cursor-pointer font-light"
              >
                <option value="relevant">Curated Editorial</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Client Acclaim</option>
              </select>
            </div>

          </div>
        </div>
      </div>

      {/* 4. PRODUCT EDITORIAL GRID */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        {loading ? (
          <ProductGridSkeleton cols={cols} />
        ) : products.length === 0 ? (
          <ComingSoonState
            previewImage={meta.bannerImg}
            selectionLabel={[
              meta.title,
              selectedMaterialFilter !== "all" ? selectedMaterialFilter.toUpperCase() : null,
              priceFilter !== "all" ? priceFilter.replace("-", " ").toUpperCase() : null,
            ]
              .filter(Boolean)
              .join(" • ")}
            onReset={
              selectedMaterialFilter !== "all" || priceFilter !== "all"
                ? () => {
                    setSelectedMaterialFilter("all");
                    setPriceFilter("all");
                  }
                : undefined
            }
            resetLabel="RESET FILTERS"
          />
        ) : (
          <div
            className={`grid gap-x-8 gap-y-14 transition-all duration-300 ${
              cols === 2
                ? "grid-cols-1 sm:grid-cols-2"
                : cols === 3
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {products.map((p, idx) => {
              const isWishlisted = wishlist.includes(p.id);
              const materialTag =
                p.materialCategory === "bridal" || p.materialCategory === "imitation"
                  ? "BRIDAL & POLKI"
                  : p.materialCategory === "statement"
                  ? "EVERYDAY STATEMENT"
                  : "HANDCRAFTED ATELIER";

              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.05 }}
                  key={p.id}
                  className="group flex flex-col justify-between"
                >
                  {/* Image Container with Luxury Hover & Badge */}
                  <div className="aspect-[4/5] w-full bg-[#EAE8E3] overflow-hidden relative border border-black/[0.04] mb-5">
                    
                    {/* Primary Image */}
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                    />

                    {/* Secondary Image on Hover */}
                    {p.images[1] && (
                      <img
                        src={p.images[1]}
                        alt={p.name}
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                      />
                    )}

                    {/* Editorial Tag */}
                    <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-md px-2.5 py-1 text-[8px] tracking-[0.25em] uppercase text-[#111111] font-medium border border-black/[0.05]">
                      {materialTag}
                    </div>

                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(p.id)}
                      className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white p-2.5 backdrop-blur-md shadow-xs hover:scale-110 transition-all text-neutral-700"
                      aria-label="Add to Wishlist"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-colors ${
                          isWishlisted ? "fill-red-500 text-red-500" : "text-neutral-700 hover:text-black"
                        }`}
                      />
                    </button>

                    {/* Quick Config Overlay Button on Hover */}
                    <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <Link
                        href={`/products/${p.id}`}
                        className="w-full bg-[#111111]/95 hover:bg-black text-white py-3 text-[10px] tracking-[0.25em] uppercase font-medium flex items-center justify-center gap-2 backdrop-blur-xs transition-colors"
                      >
                        <span>CUSTOMIZE PIECE</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Metals Available Pill */}
                      <p className="text-[9px] tracking-[0.2em] uppercase text-[#77736D]">
                        {p.metals.slice(0, 2).join(" • ")}
                      </p>

                      {/* Title */}
                      <h3 className="font-serif text-lg text-neutral-900 leading-snug font-light mt-1 group-hover:text-[#77736D] transition-colors">
                        <Link href={`/products/${p.id}`}>
                          {p.name}
                        </Link>
                      </h3>
                    </div>

                    <div className="pt-2 border-t border-black/[0.04] flex items-center justify-between">
                      {/* Price */}
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="text-sm font-medium text-neutral-900 tracking-wide">
                          ₹{p.price.toLocaleString("en-IN")}
                        </span>
                        {p.originalPrice && p.originalPrice > p.price && (
                          <>
                            <span className="text-xs text-[#77736D] line-through font-light">
                              ₹{p.originalPrice.toLocaleString("en-IN")}
                            </span>
                            <span className="text-[9px] tracking-wider uppercase font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5">
                              {p.discountPercent ||
                                Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}
                              % OFF
                            </span>
                          </>
                        )}
                      </div>

                      {/* Category highlight */}
                      <span className="text-[10px] tracking-[0.15em] uppercase text-[#77736D] font-light">
                        {p.carats[0] !== "N/A" ? p.carats[0] : p.category}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. ATELIER CRAFTSMANSHIP PROMISE STRIP */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-12 mt-24">
        <div className="bg-[#111111] text-white p-10 md:p-16 grid grid-cols-1 md:grid-cols-3 gap-10 border border-white/10">
          <div className="space-y-3">
            <p className="text-[9px] tracking-[0.3em] uppercase text-amber-200/90 font-medium">ARTISAN HANDCRAFT</p>
            <h4 className="font-serif text-xl font-light tracking-wide">Hand-Finished Detailing</h4>
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Every piece is individually hand-polished, stone-set, and inspected in our Surat studio for heirloom-grade elegance.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[9px] tracking-[0.3em] uppercase text-amber-200/90 font-medium">TARNISH-RESISTANT PLATING</p>
            <h4 className="font-serif text-xl font-light tracking-wide">Skin-Friendly Micron Finish</h4>
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Multi-layered micron plating with anti-tarnish protective sealing and hypoallergenic nickel-free comfort.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-[9px] tracking-[0.3em] uppercase text-amber-200/90 font-medium">BRIDAL &amp; FESTIVE COUTURE</p>
            <h4 className="font-serif text-xl font-light tracking-wide">Featherweight Royal Wear</h4>
            <p className="text-xs text-white/60 font-light leading-relaxed">
              Intricate kundan, polki, and pearl craftsmanship balanced for effortless all-day celebration comfort.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
