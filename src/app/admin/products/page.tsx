"use client";

import React, { useState, useMemo, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Check,
  X,
  ExternalLink,
  Loader2,
  UploadCloud,
  CheckCircle2,
  Package,
  AlertCircle,
} from "lucide-react";
import { Product } from "@/data/jewelryData";
import { productApi, mediaApi } from "@/services/api";
import { motion, AnimatePresence } from "framer-motion";

const METAL_OPTIONS = [
  "Antique Gold Finish",
  "22K Micron Gold Finish",
  "Rose Gold Tone",
  "Rhodium Silver Tone",
  "Oxidised Heritage",
  "Polki & Kundan",
];

const CARAT_OPTIONS = ["Free Size", "Adjustable", "Small", "Medium", "Large", "Standard"];

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialMaterial = searchParams.get("material") || "all";
  const shouldAutoOpenNew = searchParams.get("action") === "new";

  const [productsList, setProductsList] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMaterial, setSelectedMaterial] = useState(initialMaterial);
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [successToast, setSuccessToast] = useState("");
  const [formError, setFormError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    id: "",
    name: "",
    category: "Rings",
    materialCategory: "handcrafted" as "handcrafted" | "bridal" | "statement" | "imitation" | "gold" | "silver",
    price: 1850,
    originalPrice: 2499,
    sellingPrice: 1850,
    rating: 5.0,
    reviewsCount: 1,
    description: "",
    metals: ["Antique Gold Finish"],
    carats: ["Standard"],
    images: ["/product-ring.png"],
    specs: {
      Finish: "Tarnish-Resistant Micron Plating",
      Craft: "Handcrafted in Surat",
      Comfort: "Nickel-Free & Lightweight",
    } as Record<string, string>,
  });

  const [newImageUrl, setNewImageUrl] = useState("");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await productApi.getAll();
      if (res && Array.isArray(res.data)) {
        setProductsList(res.data);
      }
    } catch (e) {
      console.warn("Products fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (shouldAutoOpenNew) {
      handleOpenAddModal();
    }
  }, [shouldAutoOpenNew]);

  const filteredProducts = useMemo(() => {
    return productsList.filter((p) => {
      const matchesSearch =
        !searchTerm.trim() ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesMaterial =
        selectedMaterial === "all" || p.materialCategory === selectedMaterial;

      const matchesCategory =
        selectedCategory === "all" ||
        p.category.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesMaterial && matchesCategory;
    });
  }, [productsList, searchTerm, selectedMaterial, selectedCategory]);

  const priceRangeLabel = useMemo(() => {
    if (productsList.length === 0) return "No listings yet";
    const prices = productsList.map((p) => p.price || 0);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    if (min === max) return `₹${min.toLocaleString("en-IN")}`;
    return `₹${min.toLocaleString("en-IN")} – ₹${max.toLocaleString("en-IN")}`;
  }, [productsList]);

  const handleOpenAddModal = () => {
    setEditingProductId(null);
    setFormError("");
    setForm({
      id: "",
      name: "",
      category: "Rings",
      materialCategory: "handcrafted",
      price: 1850,
      originalPrice: 2499,
      sellingPrice: 1850,
      rating: 5.0,
      reviewsCount: 1,
      description:
        "Handcrafted inside our Surat atelier with skin-friendly micron plating and precision artisan detailing.",
      metals: ["Antique Gold Finish", "Rose Gold Tone"],
      carats: ["Standard"],
      images: ["/product-ring.png"],
      specs: {
        Finish: "Tarnish-Resistant Micron Plating",
        Craft: "Handcrafted in Surat",
        Comfort: "Nickel-Free & Lightweight",
      },
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product: Product) => {
    setEditingProductId(
      product.id || (product as any)._id || (product as any).customId
    );
    setFormError("");
    setForm({
      id: product.id || (product as any)._id,
      name: product.name,
      category: product.category,
      materialCategory: product.materialCategory || "handcrafted",
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      sellingPrice: product.sellingPrice || product.price,
      rating: product.rating,
      reviewsCount: product.reviewsCount,
      description: product.description,
      metals: product.metals?.length ? product.metals : ["Antique Gold Finish"],
      carats: product.carats?.length ? product.carats : ["Standard"],
      images: product.images?.length ? product.images : ["/product-ring.png"],
      specs: product.specs || {},
    });
    setIsModalOpen(true);
  };

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(""), 4000);
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm("Remove this jewelry piece from your catalog?")) {
      setProductsList((prev) =>
        prev.filter((p) => p.id !== id && (p as any)._id !== id)
      );
      try {
        await productApi.delete(id);
        await fetchProducts();
        showToast("Product removed from catalog.");
      } catch (e) {
        console.warn("Delete product warning:", e);
      }
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setFormError("Please enter a product name.");
      return;
    }
    const mrp = Number(form.originalPrice || form.price || 0);
    const sell = Number(form.sellingPrice || mrp);
    if (sell <= 0) {
      setFormError("Please enter a valid selling price greater than 0.");
      return;
    }
    if (mrp > 0 && sell > mrp) {
      setFormError("Selling Price cannot be higher than Price (MRP).");
      return;
    }

    const payload = {
      ...form,
      price: mrp > 0 ? mrp : sell,
      originalPrice: mrp > sell ? mrp : 0,
      sellingPrice: sell,
    };

    try {
      setIsSaving(true);
      setFormError("");
      if (editingProductId) {
        const res = await productApi.update(editingProductId, payload);
        if (res && res.success === false) {
          setFormError(res.message || "Unable to update product.");
          return;
        }
        await fetchProducts();
        showToast("Product updated successfully.");
      } else {
        const res = await productApi.create(payload);
        if (res && res.success === false) {
          setFormError(res.message || "Unable to add product.");
          return;
        }
        await fetchProducts();
        showToast("New jewelry piece published to your store.");
      }
      setIsModalOpen(false);
    } catch (err: any) {
      setFormError(err?.message || "Something went wrong while saving.");
    } finally {
      setIsSaving(false);
    }
  };

  const toggleChip = (field: "metals" | "carats", value: string) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      const next = exists
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value];
      return {
        ...prev,
        [field]: next.length > 0 ? next : [value],
      };
    });
  };

  const handleAddImage = () => {
    if (newImageUrl.trim() && !form.images.includes(newImageUrl.trim())) {
      setForm({ ...form, images: [...form.images, newImageUrl.trim()] });
      setNewImageUrl("");
    }
  };

  const handleCloudinaryUploadForProduct = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        setIsUploadingPhoto(true);
        const res = await mediaApi.upload(
          file,
          form.name || file.name,
          form.materialCategory === "bridal" || form.materialCategory === "imitation"
            ? "Bridal & Polki"
            : form.materialCategory === "statement"
            ? "Statement"
            : "Handcrafted"
        );
        if (res && res.success && res.data && res.data.url) {
          setForm((prev) => ({
            ...prev,
            images: [res.data.url, ...prev.images],
          }));
          showToast("Image uploaded.");
        } else {
          setFormError(
            res?.message || "Upload failed. Check Cloudinary credentials or paste an image URL."
          );
        }
      } catch (err: any) {
        setFormError(err?.message || "Image upload failed.");
      } finally {
        setIsUploadingPhoto(false);
      }
    }
  };

  const handleRemoveImage = (index: number) => {
    const updated = form.images.filter((_, i) => i !== index);
    setForm({
      ...form,
      images: updated.length > 0 ? updated : ["/product-ring.png"],
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal">
            Jewelry Catalog
          </h1>
          <p className="text-sm text-stone-500 mt-0.5">
            Add, edit, and organize pieces across Handcrafted, Bridal &amp; Polki, and Everyday Statement collections.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-[#141311] hover:bg-black text-white px-5 py-2.5 text-xs font-medium rounded-xl transition-all shadow-xs inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Piece</span>
        </button>
      </div>

      {/* Success Toast */}
      {successToast && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 px-4 py-3 rounded-xl text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-stone-200/80 rounded-2xl p-5">
          <p className="text-xs text-stone-500">Handcrafted</p>
          <p className="text-2xl font-semibold text-stone-900 mt-1">
            {productsList.filter((p) => p.materialCategory === "handcrafted" || p.materialCategory === "imitation").length}
          </p>
        </div>
        <div className="bg-white border border-stone-200/80 rounded-2xl p-5">
          <p className="text-xs text-stone-500">Bridal &amp; Polki</p>
          <p className="text-2xl font-semibold text-stone-900 mt-1">
            {productsList.filter((p) => p.materialCategory === "bridal").length}
          </p>
        </div>
        <div className="bg-white border border-stone-200/80 rounded-2xl p-5">
          <p className="text-xs text-stone-500">Everyday Statement</p>
          <p className="text-2xl font-semibold text-stone-900 mt-1">
            {productsList.filter((p) => p.materialCategory === "statement").length}
          </p>
        </div>
        <div className="bg-white border border-stone-200/80 rounded-2xl p-5">
          <p className="text-xs text-stone-500">Price Range</p>
          <p className="text-lg sm:text-xl font-semibold text-amber-800 mt-1.5 truncate">
            {priceRangeLabel}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-stone-200/80 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by piece name, description, or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 pl-10 pr-4 text-xs text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:border-stone-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedMaterial}
            onChange={(e) => setSelectedMaterial(e.target.value)}
            className="bg-stone-50 border border-stone-200 rounded-xl py-2.5 px-3 text-xs text-stone-800 focus:outline-none cursor-pointer"
          >
            <option value="all">All Collections</option>
            <option value="handcrafted">Handcrafted Jewelry</option>
            <option value="bridal">Bridal &amp; Polki</option>
            <option value="statement">Everyday Statement</option>
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-stone-50 border border-stone-200 rounded-xl py-2.5 px-3 text-xs text-stone-800 focus:outline-none cursor-pointer"
          >
            <option value="all">All Categories</option>
            <option value="rings">Rings</option>
            <option value="bracelets">Bracelets</option>
            <option value="necklaces">Necklaces</option>
            <option value="earrings">Earrings</option>
          </select>
        </div>
      </div>

      {/* Table or Empty State */}
      {loading ? (
        <div className="bg-white border border-stone-200/80 rounded-2xl p-6 space-y-3 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-14 bg-stone-100 rounded-xl" />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white border border-stone-200/80 rounded-2xl p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto text-stone-500">
            <Package className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-stone-900">
              {productsList.length === 0
                ? "No jewelry pieces added yet"
                : "No pieces match your filters"}
            </h3>
            <p className="text-xs text-stone-500 max-w-md mx-auto">
              {productsList.length === 0
                ? "Your storefront currently displays the Coming Soon showcase. Add your first piece whenever you are ready to launch listings."
                : "Try clearing your search or changing the selected material and category filters."}
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-1">
            {productsList.length === 0 ? (
              <button
                onClick={handleOpenAddModal}
                className="bg-[#141311] hover:bg-black text-white px-5 py-2.5 text-xs font-medium rounded-xl inline-flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add First Piece</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedMaterial("all");
                  setSelectedCategory("all");
                }}
                className="border border-stone-200 hover:bg-stone-50 text-stone-800 px-5 py-2.5 text-xs font-medium rounded-xl cursor-pointer"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white border border-stone-200/80 rounded-2xl overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-100 bg-stone-50/80 text-[11px] font-medium text-stone-500">
                  <th className="py-3.5 px-5">Product</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Material</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Options</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700">
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id || (product as any)._id}
                    className="hover:bg-stone-50/70 transition-colors"
                  >
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 bg-stone-100 border border-stone-200/80 shrink-0 overflow-hidden rounded-xl">
                          <img
                            src={
                              product.images?.[0] ||
                              (product as any).image ||
                              "/editorial_left.jpg"
                            }
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-stone-900 truncate">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-stone-400 truncate max-w-[200px]">
                            {product.id || (product as any)._id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 font-medium text-stone-700">
                      {product.category}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-1 text-[11px] font-medium rounded-full border ${
                          product.materialCategory === "bridal" || product.materialCategory === "imitation"
                            ? "bg-rose-50 text-rose-900 border-rose-200"
                            : product.materialCategory === "statement"
                            ? "bg-stone-100 text-stone-800 border-stone-200"
                            : "bg-amber-50 text-amber-900 border-amber-200"
                        }`}
                      >
                        {product.materialCategory === "bridal" || product.materialCategory === "imitation"
                          ? "Bridal & Polki"
                          : product.materialCategory === "statement"
                          ? "Statement"
                          : "Handcrafted"}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-stone-900">
                          ₹{(product.price || 0).toLocaleString("en-IN")}
                        </span>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <>
                            <span className="text-xs text-stone-400 line-through">
                              ₹{product.originalPrice.toLocaleString("en-IN")}
                            </span>
                            <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                              {product.discountPercent ||
                                Math.round(
                                  ((product.originalPrice - product.price) / product.originalPrice) * 100
                                )}
                              % OFF
                            </span>
                          </>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-xs text-stone-500">
                      <div>{product.metals?.slice(0, 2).join(", ") || "Solid Metal"}</div>
                      <div className="text-[11px] text-stone-400">
                        {product.carats?.join(", ") || "N/A"}
                      </div>
                    </td>

                    <td className="py-3.5 px-5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/products/${product.id || (product as any)._id}`}
                          target="_blank"
                          className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors"
                          title="Preview on Storefront"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleOpenEditModal(product)}
                          className="p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors cursor-pointer"
                          title="Edit Piece"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            handleDeleteProduct(product.id || (product as any)._id)
                          }
                          className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete Piece"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="bg-white border border-stone-200 max-w-3xl w-full p-6 sm:p-8 relative space-y-6 shadow-2xl my-8 max-h-[90vh] overflow-y-auto rounded-2xl"
            >
              <div className="flex items-start justify-between border-b border-stone-100 pb-4">
                <div>
                  <p className="text-xs font-medium text-amber-700">
                    {editingProductId ? "Edit Product" : "New Product"}
                  </p>
                  <h3 className="font-serif text-2xl font-normal text-stone-900 mt-0.5">
                    {editingProductId ? form.name : "Add Jewelry Creation"}
                  </h3>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {formError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleSaveProduct} className="space-y-5">
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Product Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Sculptural Artisan Ring"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 px-3.5 text-sm text-stone-900 focus:bg-white focus:outline-none focus:border-stone-900"
                  />
                </div>

                {/* Price, Selling Price & Discount Preview */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      Price / MRP (INR ₹) *
                    </label>
                    <input
                      required
                      type="number"
                      min={0}
                      value={form.originalPrice}
                      onChange={(e) =>
                        setForm({ ...form, originalPrice: Number(e.target.value) })
                      }
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 px-3.5 text-sm text-stone-900 focus:bg-white focus:outline-none focus:border-stone-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      Selling Price (INR ₹) *
                    </label>
                    <input
                      required
                      type="number"
                      min={0}
                      value={form.sellingPrice}
                      onChange={(e) =>
                        setForm({ ...form, sellingPrice: Number(e.target.value) })
                      }
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 px-3.5 text-sm text-stone-900 focus:bg-white focus:outline-none focus:border-stone-900"
                    />
                  </div>

                  <div className="bg-stone-50 border border-stone-200/80 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                    <span className="text-xs text-stone-500">Discount</span>
                    {form.originalPrice > form.sellingPrice && form.sellingPrice > 0 ? (
                      <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                        {Math.round(
                          ((form.originalPrice - form.sellingPrice) / form.originalPrice) * 100
                        )}
                        % OFF (Save ₹{(form.originalPrice - form.sellingPrice).toLocaleString("en-IN")})
                      </span>
                    ) : (
                      <span className="text-xs text-stone-400">No discount</span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      Collection Style *
                    </label>
                    <select
                      value={form.materialCategory}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          materialCategory: e.target.value as any,
                        })
                      }
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 px-3.5 text-sm text-stone-900 focus:outline-none cursor-pointer"
                    >
                      <option value="handcrafted">Handcrafted Jewelry</option>
                      <option value="bridal">Bridal &amp; Polki</option>
                      <option value="statement">Everyday Statement</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      Category *
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                      }
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 px-3.5 text-sm text-stone-900 focus:outline-none cursor-pointer"
                    >
                      <option value="Rings">Rings</option>
                      <option value="Bracelets">Bracelets</option>
                      <option value="Earrings">Earrings</option>
                      <option value="Necklaces">Necklaces</option>
                    </select>
                  </div>
                </div>

                {/* Metals & Carats Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-2">
                      Finish &amp; Tone Options
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {METAL_OPTIONS.map((metal) => {
                        const selected = form.metals.includes(metal);
                        return (
                          <button
                            key={metal}
                            type="button"
                            onClick={() => toggleChip("metals", metal)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                              selected
                                ? "bg-[#141311] text-white border-[#141311]"
                                : "bg-stone-50 text-stone-600 border-stone-200 hover:border-stone-300"
                            }`}
                          >
                            {metal}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-2">
                      Sizes &amp; Fit
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {CARAT_OPTIONS.map((carat) => {
                        const selected = form.carats.includes(carat);
                        return (
                          <button
                            key={carat}
                            type="button"
                            onClick={() => toggleChip("carats", carat)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                              selected
                                ? "bg-[#141311] text-white border-[#141311]"
                                : "bg-stone-50 text-stone-600 border-stone-200 hover:border-stone-300"
                            }`}
                          >
                            {carat}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-sm text-stone-900 focus:bg-white focus:outline-none focus:border-stone-900 leading-relaxed"
                  />
                </div>

                {/* Photos */}
                <div className="space-y-3 pt-3 border-t border-stone-100">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-stone-700">
                      Product Photos ({form.images.length})
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 px-3 py-1.5 border border-emerald-200 rounded-xl cursor-pointer hover:bg-emerald-100 transition-colors">
                      {isUploadingPhoto ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-700" />
                          <span>Uploading...</span>
                        </>
                      ) : (
                        <>
                          <UploadCloud className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Upload Photo</span>
                        </>
                      )}
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleCloudinaryUploadForProduct}
                        disabled={isUploadingPhoto}
                      />
                    </label>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Or paste image URL (e.g. /product-ring.png)"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      className="flex-1 bg-stone-50 border border-stone-200 rounded-xl py-2 px-3 text-xs text-stone-900 focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddImage}
                      className="bg-stone-900 hover:bg-black text-white px-4 py-2 rounded-xl text-xs font-medium shrink-0 cursor-pointer"
                    >
                      Add URL
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-3 pt-1">
                    {form.images.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative group aspect-square bg-stone-100 border border-stone-200 overflow-hidden rounded-xl"
                      >
                        <img
                          src={img}
                          alt={`Preview ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(idx)}
                          className="absolute top-1.5 right-1.5 p-1 bg-rose-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                        {idx === 0 && (
                          <div className="absolute bottom-1.5 left-1.5 bg-black/75 text-white text-[10px] font-medium px-2 py-0.5 rounded-md">
                            Cover
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 border border-stone-200 text-stone-700 text-xs font-medium rounded-xl hover:bg-stone-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="bg-[#141311] hover:bg-black text-white px-6 py-2.5 text-xs font-medium rounded-xl transition-all inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>
                          {editingProductId ? "Save Changes" : "Publish Product"}
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AdminProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 bg-white border border-stone-200 rounded-2xl animate-pulse h-64" />
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
