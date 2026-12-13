"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  Save,
  Smartphone,
  Server,
  Activity,
  Trash2,
} from "lucide-react";
import { bannerApi, systemApi, orderApi, inquiryApi } from "@/services/api";

export default function AdminSettingsPage() {
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    brandName: "SOOVARNA JEWELS",
    tagline: "Handcrafted Surat Artisan & Bridal Jewelry",
    atelierAddress:
      "401-404, Diamond World, Mini Bazar, Varachha, Surat, Gujarat 395006",
    contactEmail: "concierge@soovarnajewels.com",
    contactPhone: "+91 96384 70305",
    whatsAppNumber: "+919638470305",
    currency: "INR (₹)",
    goldPurityDefault: "Tarnish-Resistant Micron Plating",
    silverPurityDefault: "Nickel-Free Hand-Finished Alloy",
    gstPercentage: "3%",
    freeShippingAbove: "₹10,000",
    insuranceProvider: "BVC Logistics & Sequel Secured",
  });

  const [pingStatus, setPingStatus] = useState<
    "idle" | "checking" | "online" | "offline"
  >("idle");
  const [pingDetails, setPingDetails] = useState<string>("");
  const [isPurging, setIsPurging] = useState(false);
  const [purgeMessage, setPurgeMessage] = useState("");

  useEffect(() => {
    handlePingServer();
    bannerApi
      .getVisuals()
      .then((res) => {
        if (res && res.data && res.data.brandSettings) {
          setForm((prev) => ({ ...prev, ...res.data.brandSettings }));
        }
      })
      .catch((e) => {
        console.warn("Settings fetch notice:", e.message);
      });
  }, []);

  const handlePingServer = async () => {
    setPingStatus("checking");
    setPingDetails("");
    try {
      const res = await systemApi.checkHealth();
      if (res && res.success) {
        setPingStatus("online");
        setPingDetails(
          `Database: ${res.database || "connected"} • Media Storage: ${
            res.cloudinary || "pending"
          }`
        );
      } else {
        setPingStatus("offline");
        setPingDetails(res?.message || "Server returned an error.");
      }
    } catch (err: any) {
      setPingStatus("offline");
      setPingDetails(err.message || "Failed to reach health endpoint.");
    }
  };

  const handlePurgeAllDbRecords = async () => {
    if (!window.confirm("Clear all orders and inquiries records to 0?")) {
      return;
    }
    setIsPurging(true);
    setPurgeMessage("");
    try {
      await Promise.allSettled([orderApi.purgeAll(), inquiryApi.purgeAll()]);
      setPurgeMessage("Orders and inquiries cleared.");
      setTimeout(() => setPurgeMessage(""), 4000);
    } catch (e: any) {
      setPurgeMessage("Notice: " + e.message);
    } finally {
      setIsPurging(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await bannerApi.updateVisuals({ brandSettings: form });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e: any) {
      console.warn("Failed to save settings:", e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal">
            Store Settings
          </h1>
          <p className="text-sm text-stone-500 mt-0.5">
            Update contact details, WhatsApp concierge number, and craftsmanship standards.
          </p>
        </div>

        {saved && (
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-900 border border-emerald-200 px-4 py-2 text-xs font-medium rounded-xl">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Settings saved</span>
          </div>
        )}
      </div>

      {/* System Status */}
      <div className="bg-white border border-stone-200/80 rounded-2xl p-6 space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700 border border-amber-200/70">
              <Server className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-stone-900">System Health</h2>
              <p className="text-xs text-stone-500">
                Database and cloud storage connection status
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePingServer}
            disabled={pingStatus === "checking"}
            className="bg-stone-100 hover:bg-stone-200/70 text-stone-800 px-4 py-2 text-xs font-medium rounded-xl inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Check Status</span>
          </button>
        </div>

        {pingStatus !== "idle" && (
          <div
            className={`p-3.5 rounded-xl border text-xs flex flex-wrap items-center gap-2 ${
              pingStatus === "online"
                ? "bg-emerald-50/80 border-emerald-200 text-emerald-900"
                : pingStatus === "offline"
                ? "bg-rose-50 border-rose-200 text-rose-900"
                : "bg-amber-50 border-amber-200 text-amber-900"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                pingStatus === "online"
                  ? "bg-emerald-500"
                  : pingStatus === "offline"
                  ? "bg-rose-500"
                  : "bg-amber-500 animate-pulse"
              }`}
            />
            <span className="font-semibold">
              {pingStatus === "online"
                ? "Connected"
                : pingStatus === "offline"
                ? "Connection Issue"
                : "Checking..."}
            </span>
            {pingDetails && <span className="text-stone-600">— {pingDetails}</span>}
          </div>
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white border border-stone-200/80 rounded-2xl p-6 space-y-5 shadow-2xs">
          <div className="border-b border-stone-100 pb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold text-stone-900">
              Contact &amp; Concierge
            </h2>
            <Smartphone className="w-4 h-4 text-stone-400" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Store Name
              </label>
              <input
                type="text"
                value={form.brandName}
                onChange={(e) => setForm({ ...form, brandName: e.target.value })}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                WhatsApp Number
              </label>
              <input
                type="text"
                value={form.whatsAppNumber}
                onChange={(e) =>
                  setForm({ ...form, whatsAppNumber: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Support Email
              </label>
              <input
                type="email"
                value={form.contactEmail}
                onChange={(e) =>
                  setForm({ ...form, contactEmail: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Showroom Phone
              </label>
              <input
                type="text"
                value={form.contactPhone}
                onChange={(e) =>
                  setForm({ ...form, contactPhone: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Atelier Address
              </label>
              <textarea
                rows={2}
                value={form.atelierAddress}
                onChange={(e) =>
                  setForm({ ...form, atelierAddress: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="bg-white border border-stone-200/80 rounded-2xl p-6 space-y-5 shadow-2xs">
          <div className="border-b border-stone-100 pb-3 flex items-center justify-between">
            <h2 className="text-base font-semibold text-stone-900">
              Craftsmanship &amp; Tax Standards
            </h2>
            <ShieldCheck className="w-4 h-4 text-stone-400" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Plating Standard
              </label>
              <input
                type="text"
                value={form.goldPurityDefault}
                onChange={(e) =>
                  setForm({ ...form, goldPurityDefault: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Alloy Comfort Standard
              </label>
              <input
                type="text"
                value={form.silverPurityDefault}
                onChange={(e) =>
                  setForm({ ...form, silverPurityDefault: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                GST Rate
              </label>
              <input
                type="text"
                value={form.gstPercentage}
                onChange={(e) =>
                  setForm({ ...form, gstPercentage: e.target.value })
                }
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-sm text-stone-900 focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-[#141311] hover:bg-black text-white px-6 py-3 text-xs font-medium rounded-xl inline-flex items-center gap-2 shadow-xs disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : "Save Settings"}</span>
          </button>
        </div>
      </form>

      {/* Maintenance / Danger Zone */}
      <div className="bg-white border border-rose-200/70 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-stone-900">Clear Test Activity</p>
          <p className="text-xs text-stone-500 mt-0.5">
            Remove all recorded orders and inquiries from the database.
          </p>
          {purgeMessage && (
            <p className="text-xs text-emerald-700 mt-1.5 font-medium">
              {purgeMessage}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handlePurgeAllDbRecords}
          disabled={isPurging}
          className="bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 px-4 py-2 text-xs font-medium rounded-xl inline-flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>{isPurging ? "Clearing..." : "Clear Orders & Inquiries"}</span>
        </button>
      </div>
    </div>
  );
}
