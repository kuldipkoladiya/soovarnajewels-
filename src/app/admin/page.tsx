"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Package,
  MessageSquareText,
  IndianRupee,
  Plus,
  ChevronRight,
  LayoutTemplate,
  Image as ImageIcon,
  ExternalLink,
  Gem,
  Sparkles,
  Shield,
} from "lucide-react";
import { AdminOrder, AdminInquiry } from "@/data/adminData";
import { Product } from "@/data/jewelryData";
import { orderApi, productApi, inquiryApi } from "@/services/api";
import { motion } from "framer-motion";

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [ordersRes, productsRes, inquiriesRes] = await Promise.allSettled([
          orderApi.getAll(),
          productApi.getAll(),
          inquiryApi.getAll(),
        ]);

        setOrders(
          ordersRes.status === "fulfilled" && Array.isArray(ordersRes.value?.data)
            ? ordersRes.value.data
            : []
        );
        setProducts(
          productsRes.status === "fulfilled" && Array.isArray(productsRes.value?.data)
            ? productsRes.value.data
            : []
        );
        setInquiries(
          inquiriesRes.status === "fulfilled" && Array.isArray(inquiriesRes.value?.data)
            ? inquiriesRes.value.data
            : []
        );
      } catch (e) {
        console.warn("Dashboard sync warning:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const totalRevenue = orders.reduce((sum, ord) => sum + (ord.totalAmount || 0), 0);
  const totalHandcrafted = products.filter(
    (p) => p.materialCategory === "handcrafted" || p.materialCategory === "imitation"
  ).length;
  const totalBridal = products.filter((p) => p.materialCategory === "bridal").length;
  const totalStatement = products.filter((p) => p.materialCategory === "statement").length;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  const STAT_CARDS = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      subtext: orders.length > 0 ? `Across ${orders.length} orders` : "No orders placed yet",
      icon: IndianRupee,
      tint: "bg-amber-50 text-amber-700 border-amber-200/70",
      href: "/admin/orders",
    },
    {
      title: "Orders",
      value: String(orders.length),
      subtext:
        orders.filter((o) => o.fulfillmentStatus !== "Delivered").length > 0
          ? `${orders.filter((o) => o.fulfillmentStatus !== "Delivered").length} in progress`
          : "All caught up",
      icon: ShoppingBag,
      tint: "bg-sky-50 text-sky-700 border-sky-200/70",
      href: "/admin/orders",
    },
    {
      title: "Catalog Pieces",
      value: String(products.length),
      subtext:
        products.length > 0
          ? `${totalHandcrafted} Handcrafted • ${totalBridal} Bridal • ${totalStatement} Statement`
          : "Coming Soon mode active",
      icon: Package,
      tint: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
      href: "/admin/products",
    },
    {
      title: "Inquiries & Waitlist",
      value: String(inquiries.length),
      subtext:
        inquiries.filter((i) => i.status === "New").length > 0
          ? `${inquiries.filter((i) => i.status === "New").length} awaiting reply`
          : "No unread inquiries",
      icon: MessageSquareText,
      tint: "bg-violet-50 text-violet-700 border-violet-200/70",
      href: "/admin/inquiries",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "Dispatched":
        return "bg-sky-50 text-sky-800 border-sky-200";
      case "Setting Stones":
      case "In Crafting":
        return "bg-amber-50 text-amber-800 border-amber-200";
      default:
        return "bg-stone-100 text-stone-700 border-stone-200";
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-white border border-stone-200/80 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xs">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-amber-700">Soovarna Jewels • Store Overview</p>
          <h1 className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal">
            {getGreeting()}, Atelier Director
          </h1>
          <p className="text-sm text-stone-500 max-w-xl">
            Manage your jewelry catalog, track customer orders, follow up on Coming Soon waitlist requests, and customize storefront imagery.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/admin/products?action=new"
            className="bg-[#141311] hover:bg-black text-white px-5 py-2.5 text-xs font-medium rounded-xl transition-all shadow-xs inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Jewelry Piece</span>
          </Link>
          <Link
            href="/admin/banners"
            className="bg-stone-100 hover:bg-stone-200/70 text-stone-800 px-4 py-2.5 text-xs font-medium rounded-xl transition-colors inline-flex items-center gap-2"
          >
            <LayoutTemplate className="w-4 h-4 text-stone-600" />
            <span>Edit Store Banners</span>
          </Link>
          <Link
            href="/"
            target="_blank"
            className="bg-white hover:bg-stone-50 text-stone-700 border border-stone-200 px-4 py-2.5 text-xs font-medium rounded-xl transition-colors inline-flex items-center gap-2"
          >
            <span>Open Storefront</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {STAT_CARDS.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
            >
              <Link
                href={stat.href}
                className="block bg-white border border-stone-200/80 hover:border-stone-300 rounded-2xl p-6 shadow-2xs hover:shadow-sm transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-stone-500">{stat.title}</span>
                  <div className={`p-2.5 rounded-xl border ${stat.tint}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                {loading ? (
                  <div className="space-y-2 animate-pulse">
                    <div className="h-7 w-24 bg-stone-200 rounded-md" />
                    <div className="h-3.5 w-36 bg-stone-100 rounded-md" />
                  </div>
                ) : (
                  <div>
                    <p className="text-2xl sm:text-3xl font-semibold text-stone-900 tracking-tight">
                      {stat.value}
                    </p>
                    <p className="text-xs text-stone-500 mt-1">{stat.subtext}</p>
                  </div>
                )}
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Collections Breakdown */}
      <div className="bg-white border border-stone-200/80 rounded-2xl p-6 sm:p-7 space-y-5 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-4">
          <div>
            <h2 className="text-base font-semibold text-stone-900">Collections by Craft Style</h2>
            <p className="text-xs text-stone-500 mt-0.5">
              {products.length === 0
                ? "Collections with 0 listings automatically show the Coming Soon showcase on your storefront."
                : "Live count of published pieces across each handcrafted collection."}
            </p>
          </div>
          <Link
            href="/admin/products"
            className="text-xs font-medium text-amber-800 hover:text-amber-950 inline-flex items-center gap-1"
          >
            <span>Manage Catalog</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/admin/products?material=handcrafted"
            className="group p-5 rounded-xl bg-amber-50/60 border border-amber-200/70 hover:border-amber-300 transition-all space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gem className="w-4 h-4 text-amber-700" />
                <span className="text-sm font-semibold text-stone-900">Handcrafted Jewelry</span>
              </div>
              <span className="text-xs font-semibold text-amber-900 bg-amber-200/70 px-2.5 py-0.5 rounded-full">
                {totalHandcrafted}
              </span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Artisan hand-finished necklaces, rings, and earrings crafted in Surat.
            </p>
          </Link>

          <Link
            href="/admin/products?material=statement"
            className="group p-5 rounded-xl bg-stone-50 border border-stone-200/80 hover:border-stone-300 transition-all space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-stone-700" />
                <span className="text-sm font-semibold text-stone-900">Everyday Statement</span>
              </div>
              <span className="text-xs font-semibold text-stone-800 bg-stone-200 px-2.5 py-0.5 rounded-full">
                {totalStatement}
              </span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Tarnish-resistant cuffs, drop earrings, and lightweight modern silhouettes.
            </p>
          </Link>

          <Link
            href="/admin/products?material=bridal"
            className="group p-5 rounded-xl bg-rose-50/50 border border-rose-200/70 hover:border-rose-300 transition-all space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-rose-700" />
                <span className="text-sm font-semibold text-stone-900">Bridal &amp; Polki</span>
              </div>
              <span className="text-xs font-semibold text-rose-900 bg-rose-200/70 px-2.5 py-0.5 rounded-full">
                {totalBridal}
              </span>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Royal bridal chokers, uncut polki sets, and heritage festive kundan designs.
            </p>
          </Link>
        </div>
      </div>

      {/* Recent Orders & Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Recent Orders */}
        <div className="lg:col-span-7 bg-white border border-stone-200/80 rounded-2xl p-6 space-y-5 shadow-2xs">
          <div className="flex items-center justify-between border-b border-stone-100 pb-4">
            <div>
              <h3 className="text-base font-semibold text-stone-900">Recent Orders</h3>
              <p className="text-xs text-stone-500">Latest customer purchases and fulfillment stages</p>
            </div>
            <Link
              href="/admin/orders"
              className="text-xs font-medium text-amber-800 hover:text-amber-950 inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3 animate-pulse">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-14 bg-stone-100 rounded-xl" />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="py-12 text-center bg-stone-50 rounded-xl border border-stone-100 space-y-3 px-4">
              <ShoppingBag className="w-8 h-8 text-stone-300 mx-auto" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-stone-800">No orders yet</p>
                <p className="text-xs text-stone-500">
                  Customer orders placed at checkout will appear here automatically.
                </p>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-stone-100">
              {orders.slice(0, 5).map((ord) => (
                <div
                  key={ord.id || (ord as any)._id}
                  className="py-3.5 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-stone-900 truncate">
                      {ord.customerName}
                      <span className="text-xs font-normal text-stone-400 ml-2">
                        #{ord.orderNumber}
                      </span>
                    </p>
                    <p className="text-xs text-stone-500 truncate mt-0.5">
                      {ord.items?.[0]?.productName || "Bespoke Jewelry"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-sm font-semibold text-stone-900">
                      ₹{(ord.totalAmount || 0).toLocaleString("en-IN")}
                    </span>
                    <span
                      className={`text-[11px] font-medium px-2.5 py-1 rounded-full border ${getStatusBadge(
                        ord.fulfillmentStatus
                      )}`}
                    >
                      {ord.fulfillmentStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Inquiries */}
        <div className="lg:col-span-5 bg-white border border-stone-200/80 rounded-2xl p-6 space-y-5 shadow-2xs">
          <div className="flex items-center justify-between border-b border-stone-100 pb-4">
            <div>
              <h3 className="text-base font-semibold text-stone-900">Inquiries &amp; Waitlist</h3>
              <p className="text-xs text-stone-500">Launch notifications and custom requests</p>
            </div>
            <Link
              href="/admin/inquiries"
              className="text-xs font-medium text-amber-800 hover:text-amber-950 inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3 animate-pulse">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-16 bg-stone-100 rounded-xl" />
              ))}
            </div>
          ) : inquiries.length === 0 ? (
            <div className="py-12 text-center bg-stone-50 rounded-xl border border-stone-100 space-y-3 px-4">
              <MessageSquareText className="w-8 h-8 text-stone-300 mx-auto" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-stone-800">No inquiries yet</p>
                <p className="text-xs text-stone-500">
                  Coming Soon waitlist signups and bespoke requests will appear here.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {inquiries.slice(0, 4).map((inq) => (
                <div
                  key={inq.id || (inq as any)._id}
                  className="p-4 rounded-xl bg-stone-50 border border-stone-100 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-stone-900 truncate">
                      {inq.name}
                    </span>
                    <span className="text-[11px] font-medium bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full shrink-0">
                      {inq.status}
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 line-clamp-2">{inq.message}</p>
                  <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1">
                    <span className="truncate">{inq.email}</span>
                    <Link
                      href="/admin/inquiries"
                      className="text-amber-800 hover:text-amber-950 font-medium shrink-0 ml-2"
                    >
                      Open →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Shortcuts Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/admin/media"
          className="bg-white border border-stone-200/80 hover:border-stone-300 rounded-2xl p-5 flex items-center justify-between transition-all shadow-2xs"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-stone-100 text-stone-700">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-stone-900">Media Library</p>
              <p className="text-xs text-stone-500">Upload &amp; organize campaign photography</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-stone-400" />
        </Link>

        <Link
          href="/admin/settings"
          className="bg-white border border-stone-200/80 hover:border-stone-300 rounded-2xl p-5 flex items-center justify-between transition-all shadow-2xs"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-stone-100 text-stone-700">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-stone-900">Store Settings</p>
              <p className="text-xs text-stone-500">WhatsApp concierge, address, purity &amp; tax rules</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-stone-400" />
        </Link>
      </div>
    </div>
  );
}
