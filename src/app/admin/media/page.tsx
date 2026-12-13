"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Copy,
  Check,
  ExternalLink,
  Trash2,
  UploadCloud,
  Loader2,
  CheckCircle2,
  Image as ImageIcon,
  Plus,
  X,
} from "lucide-react";
import { mediaApi } from "@/services/api";
import { MediaAsset } from "@/data/adminData";

export default function AdminMediaPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCat, setSelectedCat] = useState("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [showAddForm, setShowAddForm] = useState(false);
  const [uploadMode, setUploadMode] = useState<"file" | "url">("file");
  const [newTitle, setNewTitle] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newCat, setNewCat] = useState<MediaAsset["category"]>("Handcrafted");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccessMessage, setUploadSuccessMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchMedia = async () => {
    try {
      setLoading(true);
      const res = await mediaApi.getAll();
      if (res && Array.isArray(res.data)) {
        setAssets(res.data);
      }
    } catch (e) {
      console.warn("Media fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const filteredAssets =
    selectedCat === "all"
      ? assets
      : assets.filter((a) => a.category === selectedCat);

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      if (!newTitle) {
        setNewTitle(file.name.replace(/\.[^/.]+$/, ""));
      }
      const reader = new FileReader();
      reader.onload = () => setFilePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (uploadMode === "file") {
      if (!selectedFile) {
        alert("Please select an image or video file to upload.");
        return;
      }

      try {
        setIsUploading(true);
        const res = await mediaApi.upload(
          selectedFile,
          newTitle || selectedFile.name,
          newCat
        );

        if (res && res.success && res.data) {
          setAssets([res.data, ...assets]);
          setUploadSuccessMessage("Media asset uploaded successfully.");
          setSelectedFile(null);
          setFilePreview(null);
          setNewTitle("");
          setShowAddForm(false);
          setTimeout(() => setUploadSuccessMessage(""), 4000);
        } else {
          alert(
            res?.message ||
              "Upload failed. Please verify Cloudinary credentials in .env.local."
          );
        }
      } catch (err: any) {
        alert(`Upload error: ${err.message || "Upload failed"}`);
      } finally {
        setIsUploading(false);
      }
    } else {
      if (!newUrl.trim() || !newTitle.trim()) return;

      try {
        setIsUploading(true);
        const res = await mediaApi.createUrl({
          title: newTitle,
          url: newUrl,
          category: newCat,
        });

        if (res && res.success && res.data) {
          setAssets([res.data, ...assets]);
          setUploadSuccessMessage("Media link saved to library.");
          setNewTitle("");
          setNewUrl("");
          setShowAddForm(false);
          setTimeout(() => setUploadSuccessMessage(""), 4000);
        } else {
          alert(res?.message || "Failed to save media URL.");
        }
      } catch (err: any) {
        alert(`Failed to save media URL: ${err.message || "Unknown error"}`);
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Remove this asset from the media library?")) {
      setAssets((prev) =>
        prev.filter((a) => a.id !== id && (a as any)._id !== id)
      );
      try {
        await mediaApi.delete(id);
      } catch (e) {
        console.warn("Delete asset warning:", e);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal">
            Media Library
          </h1>
          <p className="text-sm text-stone-500 mt-0.5">
            Upload campaign photos or save external image links for products and banners.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-[#141311] hover:bg-black text-white px-5 py-2.5 text-xs font-medium rounded-xl transition-all shadow-xs inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          {showAddForm ? (
            <>
              <X className="w-4 h-4" />
              <span>Close Upload</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>Add Media</span>
            </>
          )}
        </button>
      </div>

      {uploadSuccessMessage && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 px-4 py-3 rounded-xl text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{uploadSuccessMessage}</span>
        </div>
      )}

      {/* Upload Panel */}
      {showAddForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-stone-200 rounded-2xl p-6 space-y-5 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-4">
            <h3 className="text-base font-semibold text-stone-900">
              Add Image or Video Asset
            </h3>
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setUploadMode("file")}
                className={`px-3.5 py-1.5 rounded-xl font-medium border cursor-pointer ${
                  uploadMode === "file"
                    ? "bg-[#141311] text-white border-[#141311]"
                    : "bg-stone-50 text-stone-600 border-stone-200"
                }`}
              >
                Upload File
              </button>
              <button
                type="button"
                onClick={() => setUploadMode("url")}
                className={`px-3.5 py-1.5 rounded-xl font-medium border cursor-pointer ${
                  uploadMode === "url"
                    ? "bg-[#141311] text-white border-[#141311]"
                    : "bg-stone-50 text-stone-600 border-stone-200"
                }`}
              >
                Paste Image URL
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Title *
              </label>
              <input
                required
                type="text"
                placeholder="e.g. Bridal Solitaire Campaign"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none focus:border-stone-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Category
              </label>
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as any)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:outline-none cursor-pointer"
              >
                <option value="Banners">Banners &amp; Hero</option>
                <option value="Handcrafted">Handcrafted</option>
                <option value="Bridal & Polki">Bridal &amp; Polki</option>
                <option value="Statement">Statement</option>
                <option value="Lookbook">Lookbook &amp; Editorial</option>
              </select>
            </div>

            {uploadMode === "url" ? (
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  Image URL *
                </label>
                <input
                  required
                  type="text"
                  placeholder="https://... or /image.jpg"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none focus:border-stone-900"
                />
              </div>
            ) : (
              <div>
                <label className="block text-xs font-medium text-stone-700 mb-1.5">
                  Choose File *
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  onChange={handleFileChange}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-1.5 text-xs text-stone-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-[#141311] file:text-white file:cursor-pointer"
                />
              </div>
            )}
          </div>

          {filePreview && (
            <div className="flex items-center gap-4 bg-stone-50 p-3 rounded-xl border border-stone-200/70">
              <img
                src={filePreview}
                alt="Upload preview"
                className="w-16 h-16 object-cover rounded-lg border border-stone-200"
              />
              <div className="text-xs space-y-0.5">
                <p className="font-medium text-stone-900">{selectedFile?.name}</p>
                <p className="text-stone-500">
                  {selectedFile
                    ? (selectedFile.size / (1024 * 1024)).toFixed(2)
                    : "0"}{" "}
                  MB
                </p>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 border border-stone-200 text-stone-700 text-xs font-medium rounded-xl hover:bg-stone-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUploading}
              className="bg-[#141311] hover:bg-black text-white px-5 py-2 rounded-xl text-xs font-medium inline-flex items-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <UploadCloud className="w-3.5 h-3.5" />
                  <span>Save Asset</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {["all", "Banners", "Handcrafted", "Bridal & Polki", "Statement", "Lookbook"].map(
          (cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer ${
                selectedCat === cat
                  ? "bg-[#141311] text-white"
                  : "bg-white border border-stone-200 text-stone-600 hover:text-stone-900"
              }`}
            >
              {cat === "all" ? "All Assets" : cat}
            </button>
          )
        )}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-64 bg-white border border-stone-200 rounded-2xl" />
          ))}
        </div>
      ) : filteredAssets.length === 0 ? (
        <div className="bg-white border border-stone-200/80 rounded-2xl p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
            <ImageIcon className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-stone-900">No media assets yet</h3>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            Upload campaign photos or add image URLs so you can easily reuse them across products and banners.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredAssets.map((asset) => {
            const assetId = asset.id || (asset as any)._id;
            return (
              <div
                key={assetId}
                className="group bg-white border border-stone-200/80 hover:border-stone-300 rounded-2xl transition-all flex flex-col overflow-hidden shadow-2xs"
              >
                <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                  <img
                    src={asset.url}
                    alt={asset.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-black/75 backdrop-blur-xs text-white text-[10px] font-medium px-2.5 py-0.5 rounded-full">
                    {asset.category}
                  </span>

                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a
                      href={asset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 bg-white text-stone-900 rounded-lg shadow-xs"
                      title="Open Full Image"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => handleDelete(assetId)}
                      className="p-1.5 bg-rose-600 text-white hover:bg-rose-700 rounded-lg shadow-xs cursor-pointer"
                      title="Delete Asset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-stone-900 truncate" title={asset.title}>
                      {asset.title}
                    </h4>
                    <div className="flex items-center justify-between text-[11px] text-stone-400 mt-1">
                      <span>{asset.dimensions}</span>
                      <span>{asset.size}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy(asset.url, assetId)}
                    className={`w-full py-2 px-3 rounded-xl text-xs font-medium flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                      copiedId === assetId
                        ? "bg-emerald-600 text-white border-emerald-600"
                        : "bg-stone-50 hover:bg-stone-900 hover:text-white border-stone-200 text-stone-700"
                    }`}
                  >
                    {copiedId === assetId ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied Link</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy URL</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
