"use client";

import React, { useState, useEffect } from "react";
import { Product } from "@/data/jewelryData";
import { productApi } from "@/services/api";
import HeroSection from "@/components/HeroSection";
import CategoryShowcase from "@/components/CategoryShowcase";
import ProductCategoryStrip from "@/components/ProductCategoryStrip";
import EditorialStatement from "@/components/EditorialStatement";
import AsymmetricEditorial from "@/components/AsymmetricEditorial";
import MaterialCollections from "@/components/MaterialCollections";
import FeaturedCollection from "@/components/FeaturedCollection";
import CollaborationSection from "@/components/CollaborationSection";
import FullWidthLook from "@/components/FullWidthLook";
import NewsletterSection from "@/components/NewsletterSection";
import ProductCard from "@/components/ProductCard";
import ComingSoonState from "@/components/ComingSoonState";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import { motion } from "framer-motion";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    productApi
      .getAll()
      .then((res) => {
        if (res && res.data) {
          setProducts(res.data);
        }
      })
      .catch((err) => {
        console.warn("Home products fetch error:", err);
      })
      .finally(() => {
        setLoadingProducts(false);
      });
  }, []);

  const featuredProducts = products.slice(0, 4);

  return (
    <div className="bg-[#F8F7F4] text-[#111111] overflow-x-hidden font-sans">
      
      {/* 1. Hero Campaign Section */}
      <HeroSection />

      {/* 2. Featured Category Split Section */}
      <CategoryShowcase />

      {/* 3. Product Category Strip */}
      <ProductCategoryStrip />

      {/* 4. Editorial Brand Statement */}
      <EditorialStatement />

      {/* 5. Asymmetric Jewelry Editorial */}
      <AsymmetricEditorial />

      {/* 6. Material Collections: Gold, Silver & Die Imitation */}
      <MaterialCollections />

      {/* 7. Featured Products Grid or Coming Soon Showcase */}
      <section className="py-10 md:py-14 max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="text-center space-y-3 mb-8 md:mb-10">
          <p className="text-[10px] tracking-[0.3em] text-[#77736D] uppercase">
            {featuredProducts.length > 0 ? "SELECTED PIECES" : "ATELIER UNVEILING"}
          </p>
          <h3 className="font-serif text-2xl md:text-4xl text-neutral-900 font-light">
            {featuredProducts.length > 0 ? "THE NEW CLASSICS" : "THE NEW CLASSICS • COMING SOON"}
          </h3>
        </div>

        {loadingProducts ? (
          <ProductGridSkeleton cols={4} />
        ) : featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((prod, idx) => (
              <ProductCard key={prod.id || (prod as any)._id} product={prod} idx={idx} />
            ))}
          </div>
        ) : (
          <ComingSoonState selectionLabel="NEW SEASON ATELIER COLLECTION" />
        )}
      </section>

      {/* 7. Featured Collection Spotlight */}
      <FeaturedCollection />

      {/* 8. Designer / Collaboration Section */}
      <CollaborationSection />

      {/* 9. Full-width Jewelry Look */}
      <FullWidthLook />

      {/* 10. Newsletter / Footer Editorial Section */}
      <NewsletterSection />

    </div>
  );
}
