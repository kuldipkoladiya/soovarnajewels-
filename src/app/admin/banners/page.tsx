"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Save,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Sliders,
  Layers,
  LayoutTemplate,
  Compass,
  UploadCloud,
  Loader2,
} from "lucide-react";
import {
  useSiteVisuals,
  SiteVisuals,
  DEFAULT_SITE_VISUALS,
} from "@/context/SiteVisualsContext";
import { mediaApi } from "@/services/api";
import { motion, AnimatePresence } from "framer-motion";

const PRESET_PHOTOGRAPHY = [
  { name: "Editorial Model 01", url: "/hero2.png" },
  { name: "Editorial Model 02", url: "/login.jpg" },
  { name: "Macro Diamond Ring", url: "/editorial_left.jpg" },
  { name: "Gold Chain & Necklace", url: "/necklace_product.jpg" },
  { name: "Diamond Drop Earrings", url: "/earrings_product.jpg" },
  { name: "Bridal Polki Suite", url: "/001.jpg" },
  { name: "Simplicity Lookbook", url: "/THE BEAUTY OF SIMPLICITY.jpg" },
  { name: "Solitaire Band", url: "/ENGAGEMENT RINGS.jpg" },
  { name: "Sparkling Earring", url: "/DIAMOND EARRINGS.jpg" },
];

export default function AdminBannersPage() {
  const { visuals, bulkUpdateVisuals, resetVisuals } = useSiteVisuals();
  const [formData, setFormData] = useState<SiteVisuals>(visuals);
  const [activeTab, setActiveTab] = useState<
    "hero" | "editorial" | "materials" | "categories" | "inner"
  >("hero");
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [activePreviewField, setActivePreviewField] =
    useState<keyof SiteVisuals>("heroImage");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFormData(visuals);
  }, [visuals]);

  const handleChange = (field: keyof SiteVisuals, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUploadForActiveField = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        setIsUploading(true);
        const res = await mediaApi.upload(
          file,
          `Banner-${String(activePreviewField)}`,
          "Lookbook"
        );
        if (res && res.success && res.data && res.data.url) {
          handleChange(activePreviewField, res.data.url);
          setSavedSuccess(true);
          setTimeout(() => setSavedSuccess(false), 3000);
        } else {
          alert(
            res?.message ||
              "Upload failed. Check Cloudinary credentials or pick a preset image."
          );
        }
      } catch (err: any) {
        console.warn("Upload error:", err.message);
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSaving(true);
      await bulkUpdateVisuals(formData);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err) {
      console.error("Failed to save banners:", err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = async () => {
    if (confirm("Reset all banners and headlines back to default settings?")) {
      try {
        setIsSaving(true);
        await resetVisuals();
        setFormData(DEFAULT_SITE_VISUALS);
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 4000);
      } catch (err) {
        console.error("Reset error:", err);
      } finally {
        setIsSaving(false);
      }
    }
  };

  const renderImageInput = (label: string, field: keyof SiteVisuals) => {
    const isFocused = activePreviewField === field;
    return (
      <div
        className={`p-3.5 rounded-xl border transition-colors ${
          isFocused
            ? "bg-amber-50/40 border-amber-300"
            : "bg-stone-50 border-stone-200/80"
        }`}
      >
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs font-medium text-stone-700">{label}</label>
          <button
            type="button"
            onClick={() => setActivePreviewField(field)}
            className="text-[11px] font-medium text-amber-800 hover:underline cursor-pointer"
          >
            {isFocused ? "Previewing" : "Preview"}
          </button>
        </div>
        <div className="flex items-center gap-3">
          <img
            src={String(formData[field]) || "/hero2.png"}
            alt={label}
            className="w-11 h-11 rounded-lg object-cover border border-stone-200 shrink-0 bg-stone-200"
          />
          <input
            type="text"
            value={String(formData[field])}
            onFocus={() => setActivePreviewField(field)}
            onChange={(e) => handleChange(field, e.target.value)}
            className="flex-1 bg-white border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-900 focus:outline-none focus:border-stone-900"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal">
            Storefront Banners &amp; Visuals
          </h1>
          <p className="text-sm text-stone-500 mt-0.5">
            Customize hero imagery, section titles, and showcase cards across your store.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            disabled={isSaving}
            className="bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 px-4 py-2.5 text-xs font-medium rounded-xl inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleSaveAll}
            disabled={isSaving}
            className="bg-[#141311] hover:bg-black text-white px-5 py-2.5 text-xs font-medium rounded-xl inline-flex items-center gap-2 cursor-pointer disabled:opacity-70"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-amber-300" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      <AnimatePresence>
        {savedSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="bg-emerald-50 border border-emerald-200 text-emerald-900 px-4 py-3 rounded-xl flex items-center justify-between text-xs font-medium"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Storefront visuals updated and published.</span>
            </div>
            <Link
              href="/"
              target="_blank"
              className="underline hover:text-emerald-950 inline-flex items-center gap-1"
            >
              <span>View Store</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: "hero", label: "Hero Banner", icon: LayoutTemplate },
          { id: "editorial", label: "Editorial Trio", icon: Layers },
          { id: "materials", label: "Collection Cards", icon: Sparkles },
          { id: "categories", label: "Showcases & Lookbook", icon: Compass },
          { id: "inner", label: "Inner Pages", icon: Sliders },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                isActive
                  ? "bg-[#141311] text-white shadow-xs"
                  : "bg-white border border-stone-200 text-stone-600 hover:text-stone-900"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Editor Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Form */}
        <div className="lg:col-span-8 space-y-6">
          {activeTab === "hero" && (
            <div className="bg-white border border-stone-200/80 rounded-2xl p-6 space-y-5 shadow-2xs">
              <div className="border-b border-stone-100 pb-3">
                <h3 className="text-base font-semibold text-stone-900">
                  Home Hero Banner &amp; Headlines
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  The main banner visitors see first on your homepage.
                </p>
              </div>

              {renderImageInput("Hero Background Image", "heroImage")}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Top Tagline
                  </label>
                  <input
                    type="text"
                    value={formData.heroTagline}
                    onChange={(e) => handleChange("heroTagline", e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Button Label
                  </label>
                  <input
                    type="text"
                    value={formData.heroButtonText}
                    onChange={(e) => handleChange("heroButtonText", e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Headline Line 1
                  </label>
                  <input
                    type="text"
                    value={formData.heroHeadingLine1}
                    onChange={(e) => handleChange("heroHeadingLine1", e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Headline Line 2
                  </label>
                  <input
                    type="text"
                    value={formData.heroHeadingLine2}
                    onChange={(e) => handleChange("heroHeadingLine2", e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "editorial" && (
            <div className="bg-white border border-stone-200/80 rounded-2xl p-6 space-y-4 shadow-2xs">
              <div className="border-b border-stone-100 pb-3">
                <h3 className="text-base font-semibold text-stone-900">
                  3-Column Editorial Gallery
                </h3>
              </div>
              {renderImageInput("Left Image", "editorialLeftImage")}
              {renderImageInput("Center Model Image", "editorialCenterImage")}
              {renderImageInput("Right Necklace Image", "editorialRightImage")}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Center Badge Line 1
                  </label>
                  <input
                    type="text"
                    value={formData.editorialBadgeTitle}
                    onChange={(e) =>
                      handleChange("editorialBadgeTitle", e.target.value)
                    }
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Center Badge Line 2
                  </label>
                  <input
                    type="text"
                    value={formData.editorialBadgeSubtitle}
                    onChange={(e) =>
                      handleChange("editorialBadgeSubtitle", e.target.value)
                    }
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "materials" && (
            <div className="bg-white border border-stone-200/80 rounded-2xl p-6 space-y-5 shadow-2xs">
              <div className="border-b border-stone-100 pb-3">
                <h3 className="text-base font-semibold text-stone-900">
                  Handcrafted Collection Cards
                </h3>
              </div>

              <div className="space-y-4">
                {renderImageInput("Handcrafted Jewelry Card Image", "materialGoldImage")}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Handcrafted Jewelry Card Title
                  </label>
                  <input
                    type="text"
                    value={formData.materialGoldTitle}
                    onChange={(e) =>
                      handleChange("materialGoldTitle", e.target.value)
                    }
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>

                {renderImageInput("Everyday Statement Card Image", "materialSilverImage")}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Everyday Statement Card Title
                  </label>
                  <input
                    type="text"
                    value={formData.materialSilverTitle}
                    onChange={(e) =>
                      handleChange("materialSilverTitle", e.target.value)
                    }
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>

                {renderImageInput(
                  "Bridal & Polki Card Image",
                  "materialImitationImage"
                )}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Bridal &amp; Polki Card Title
                  </label>
                  <input
                    type="text"
                    value={formData.materialImitationTitle}
                    onChange={(e) =>
                      handleChange("materialImitationTitle", e.target.value)
                    }
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "categories" && (
            <div className="bg-white border border-stone-200/80 rounded-2xl p-6 space-y-4 shadow-2xs">
              <div className="border-b border-stone-100 pb-3">
                <h3 className="text-base font-semibold text-stone-900">
                  Category Showcases &amp; Lookbook
                </h3>
              </div>
              {renderImageInput("Statement Rings Banner", "categoryRingsImage")}
              {renderImageInput(
                "Artisan Earrings Banner",
                "categoryEarringsImage"
              )}
              {renderImageInput("Full-Width Lookbook", "fullWidthLookImage")}
              {renderImageInput(
                "Featured Collection Image",
                "featuredCollectionImage"
              )}
              {renderImageInput("Collaboration Image", "collaborationImage")}
            </div>
          )}

          {activeTab === "inner" && (
            <div className="bg-white border border-stone-200/80 rounded-2xl p-6 space-y-4 shadow-2xs">
              <div className="border-b border-stone-100 pb-3">
                <h3 className="text-base font-semibold text-stone-900">
                  About, Education &amp; Contact Visuals
                </h3>
              </div>
              {renderImageInput("About Page Banner", "aboutHeroImage")}
              {renderImageInput("Craft & Care Guide Visual", "educationDiamondImage")}
              {renderImageInput("Contact Showroom Image", "contactSalonImage")}
            </div>
          )}
        </div>

        {/* Right Preview & Presets */}
        <div className="lg:col-span-4 space-y-5 sticky top-24">
          <div className="bg-white border border-stone-200/80 rounded-2xl p-5 space-y-3.5 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-stone-900">
                Selected Field Preview
              </span>
              <span className="text-[11px] bg-stone-100 text-stone-700 px-2.5 py-0.5 rounded-full">
                {String(activePreviewField)}
              </span>
            </div>

            <div className="aspect-[4/3] bg-stone-900 overflow-hidden rounded-xl relative border border-stone-200">
              <img
                src={String(formData[activePreviewField]) || "/hero2.png"}
                alt="Live Preview"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <p className="text-xs text-stone-500 truncate">
                {String(formData[activePreviewField])}
              </p>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#141311] hover:bg-black text-white text-xs font-medium rounded-xl cursor-pointer transition-colors shrink-0">
                {isUploading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-300" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <UploadCloud className="w-3.5 h-3.5 text-amber-300" />
                    <span>Upload</span>
                  </>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileUploadForActiveField}
                  disabled={isUploading}
                />
              </label>
            </div>
          </div>

          <div className="bg-white border border-stone-200/80 rounded-2xl p-5 space-y-3 shadow-2xs">
            <div>
              <span className="text-xs font-semibold text-stone-900 block">
                Quick Preset Images
              </span>
              <p className="text-xs text-stone-500 mt-0.5">
                Click any thumbnail to apply it to the selected field.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {PRESET_PHOTOGRAPHY.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChange(activePreviewField, preset.url)}
                  className="group relative aspect-square bg-stone-100 border border-stone-200 overflow-hidden rounded-xl hover:border-stone-900 transition-all cursor-pointer"
                  title={`Apply ${preset.name}`}
                >
                  <img
                    src={preset.url}
                    alt={preset.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-[10px] text-white font-semibold">Apply</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
