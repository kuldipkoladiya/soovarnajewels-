"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { bannerApi } from "@/services/api";

export interface SiteVisuals {
  // Home Hero
  heroImage: string;
  heroVideo: string;
  heroTagline: string;
  heroHeadingLine1: string;
  heroHeadingLine2: string;
  heroButtonText: string;

  // Home Editorial Section
  editorialLeftImage: string;
  editorialCenterImage: string;
  editorialRightImage: string;
  editorialBadgeTitle: string;
  editorialBadgeSubtitle: string;

  // Material Collections
  materialGoldImage: string;
  materialGoldTitle: string;
  materialGoldSubtitle: string;
  materialSilverImage: string;
  materialSilverTitle: string;
  materialSilverSubtitle: string;
  materialImitationImage: string;
  materialImitationTitle: string;
  materialImitationSubtitle: string;

  // Full Width Lookbook
  fullWidthLookImage: string;
  fullWidthLookTitle: string;
  fullWidthLookSubtitle: string;

  // Featured Collection & Collaboration
  featuredCollectionImage: string;
  featuredCollectionTitle: string;
  featuredCollectionSubtitle: string;
  collaborationImage: string;
  collaborationTitle: string;
  collaborationSubtitle: string;

  // Categories
  categoryRingsImage: string;
  categoryBraceletsImage: string;
  categoryEarringsImage: string;
  categoryNecklacesImage: string;

  // Inner Pages
  aboutHeroImage: string;
  aboutStoryImage: string;
  educationDiamondImage: string;
  contactSalonImage: string;
}

export const DEFAULT_SITE_VISUALS: SiteVisuals = {
  // Home Hero
  heroImage: "/hero2.png",
  heroVideo: "",
  heroTagline: "THE ART OF FINE JEWELRY",
  heroHeadingLine1: "TIMELESS",
  heroHeadingLine2: "ELEGANCE",
  heroButtonText: "DISCOVER COLLECTION",

  // Home Editorial
  editorialLeftImage: "/editorial_left.jpg",
  editorialCenterImage: "/login.jpg",
  editorialRightImage: "/necklace_product.jpg",
  editorialBadgeTitle: "THE ART OF",
  editorialBadgeSubtitle: "GEOMETRY",

  // Material Collections
  materialGoldImage: "/editorial_left.jpg",
  materialGoldTitle: "HANDCRAFTED JEWELRY",
  materialGoldSubtitle: "Artisan Hand-Finished",

  materialSilverImage: "/earrings_product.jpg",
  materialSilverTitle: "EVERYDAY STATEMENT",
  materialSilverSubtitle: "Tarnish-Resistant Finish",

  materialImitationImage: "/001.jpg",
  materialImitationTitle: "BRIDAL & POLKI",
  materialImitationSubtitle: "Royal Kundan & Heritage",

  // Full Width Lookbook
  fullWidthLookImage: "/THE BEAUTY OF SIMPLICITY.jpg",
  fullWidthLookTitle: "THE BEAUTY OF SIMPLICITY",
  fullWidthLookSubtitle: "A continuous flow of pure radiance.",

  // Featured Collection & Collaboration
  featuredCollectionImage: "/THE VOYAGE COLLECTION.jpg",
  featuredCollectionTitle: "THE VOYAGE COLLECTION",
  featuredCollectionSubtitle: "A study in movement, form and light.",
  collaborationImage: "/001.jpg",
  collaborationTitle: "SOOVARNA × BROOKE GREGSON",
  collaborationSubtitle: "An organic union of master craftsmanship and cosmic design.",

  // Categories
  categoryRingsImage: "/ENGAGEMENT RINGS.jpg",
  categoryBraceletsImage:
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",
  categoryEarringsImage: "/DIAMOND EARRINGS.jpg",
  categoryNecklacesImage:
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80",

  // Inner Pages
  aboutHeroImage: "/editorial_left.jpg",
  aboutStoryImage: "/hero2.png",
  educationDiamondImage: "/product-ring.png",
  contactSalonImage: "/editorial_left.jpg",
};

interface SiteVisualsContextType {
  visuals: SiteVisuals;
  updateVisual: (key: keyof SiteVisuals, value: string) => Promise<void>;
  bulkUpdateVisuals: (updated: Partial<SiteVisuals>) => Promise<void>;
  resetVisuals: () => Promise<void>;
  isLoading: boolean;
}

const SiteVisualsContext = createContext<SiteVisualsContextType | undefined>(undefined);
const VISUALS_SYNC_EVENT = "soovarna_visuals_sync";

export function SiteVisualsProvider({ children }: { children: React.ReactNode }) {
  const [visuals, setVisuals] = useState<SiteVisuals>(DEFAULT_SITE_VISUALS);
  const [isLoading, setIsLoading] = useState(true);

  const broadcastChange = (data: SiteVisuals) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(VISUALS_SYNC_EVENT, { detail: data }));
    }
  };

  useEffect(() => {
    bannerApi
      .getVisuals()
      .then((res) => {
        if (res && res.data) {
          setVisuals((prev) => ({ ...prev, ...res.data }));
        }
      })
      .catch((err) => {
        console.warn("Backend banner API fetch error:", err.message);
      })
      .finally(() => {
        setIsLoading(false);
      });

    const handleCustomSync = (e: any) => {
      if (e.detail) {
        setVisuals((prev) => ({ ...prev, ...e.detail }));
      }
    };

    window.addEventListener(VISUALS_SYNC_EVENT, handleCustomSync);
    return () => {
      window.removeEventListener(VISUALS_SYNC_EVENT, handleCustomSync);
    };
  }, []);

  const updateVisual = async (key: keyof SiteVisuals, value: string) => {
    const next = { ...visuals, [key]: value };
    setVisuals(next);
    broadcastChange(next);
    try {
      const res = await bannerApi.updateVisuals({ [key]: value });
      if (res && res.data) {
        const merged = { ...next, ...res.data };
        setVisuals(merged);
        broadcastChange(merged);
      }
    } catch (e) {
      console.error("Failed to sync banner update to backend:", e);
    }
  };

  const bulkUpdateVisuals = async (updated: Partial<SiteVisuals>) => {
    const next = { ...visuals, ...updated };
    setVisuals(next);
    broadcastChange(next);
    try {
      const res = await bannerApi.updateVisuals(updated);
      if (res && res.data) {
        const merged = { ...next, ...res.data };
        setVisuals(merged);
        broadcastChange(merged);
      }
    } catch (e) {
      console.error("Failed to bulk sync visuals to backend:", e);
    }
  };

  const resetVisuals = async () => {
    setVisuals(DEFAULT_SITE_VISUALS);
    broadcastChange(DEFAULT_SITE_VISUALS);
    try {
      const res = await bannerApi.resetVisuals();
      if (res && res.data) {
        setVisuals(DEFAULT_SITE_VISUALS);
        broadcastChange(DEFAULT_SITE_VISUALS);
      }
    } catch (e) {
      console.error("Failed to reset visuals in backend:", e);
    }
  };

  return (
    <SiteVisualsContext.Provider
      value={{
        visuals,
        updateVisual,
        bulkUpdateVisuals,
        resetVisuals,
        isLoading,
      }}
    >
      {children}
    </SiteVisualsContext.Provider>
  );
}

export function useSiteVisuals() {
  const context = useContext(SiteVisualsContext);
  if (!context) {
    return {
      visuals: DEFAULT_SITE_VISUALS,
      updateVisual: async () => {},
      bulkUpdateVisuals: async () => {},
      resetVisuals: async () => {},
      isLoading: false,
    };
  }
  return context;
}
