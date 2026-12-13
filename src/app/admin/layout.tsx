"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  MessageSquareText,
  Image as ImageIcon,
  Settings,
  ExternalLink,
  Bell,
  Search,
  LogOut,
  Menu,
  X,
  Plus,
  LayoutTemplate,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { productApi, orderApi, inquiryApi, authApi } from "@/services/api";

const PAGE_TITLES: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/products": "Jewelry Catalog",
  "/admin/orders": "Orders & Fulfillment",
  "/admin/banners": "Storefront Visuals",
  "/admin/inquiries": "Client Inquiries",
  "/admin/media": "Media Library",
  "/admin/settings": "Store Settings",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState("");
  const [adminUser, setAdminUser] = useState({
    name: "Atelier Director",
    role: "Administrator",
  });
  const [counts, setCounts] = useState({ products: 0, orders: 0, inquiries: 0 });
  const [authChecked, setAuthChecked] = useState(pathname === "/admin/login");

  useEffect(() => {
    if (pathname === "/admin/login") {
      setAuthChecked(true);
      return;
    }

    let cancelled = false;

    const initAdmin = async () => {
      try {
        const me = await authApi.getMe();
        if (!me?.success || me.user?.role !== "admin") {
          if (!cancelled) router.replace("/admin/login");
          return;
        }
        if (!cancelled && me.user) {
          setAdminUser({
            name: me.user.name || "Atelier Director",
            role: me.user.role === "admin" ? "Administrator" : me.user.role || "Staff",
          });
          setAuthChecked(true);
        }

        const [prodRes, ordRes, inqRes] = await Promise.allSettled([
          productApi.getAll(),
          orderApi.getAll(),
          inquiryApi.getAll(),
        ]);

        if (!cancelled) {
          setCounts({
            products:
              prodRes.status === "fulfilled" && Array.isArray(prodRes.value?.data)
                ? prodRes.value.data.length
                : 0,
            orders:
              ordRes.status === "fulfilled" && Array.isArray(ordRes.value?.data)
                ? ordRes.value.data.length
                : 0,
            inquiries:
              inqRes.status === "fulfilled" && Array.isArray(inqRes.value?.data)
                ? inqRes.value.data.length
                : 0,
          });
        }
      } catch (err) {
        console.warn("Admin session check warning:", err);
        if (!cancelled) router.replace("/admin/login");
      }
    };

    initAdmin();
    return () => {
      cancelled = true;
    };
  }, [pathname, router]);

  const NAV_ITEMS = useMemo(
    () => [
      { label: "Dashboard", href: "/admin", icon: LayoutDashboard, keywords: "home overview stats" },
      {
        label: "Products",
        href: "/admin/products",
        icon: Package,
        badge: counts.products > 0 ? String(counts.products) : undefined,
        keywords: "jewelry rings gold silver catalog inventory",
      },
      {
        label: "Orders",
        href: "/admin/orders",
        icon: ShoppingBag,
        badge: counts.orders > 0 ? String(counts.orders) : undefined,
        keywords: "shipping fulfillment sales tracking",
      },
      {
        label: "Inquiries & Leads",
        href: "/admin/inquiries",
        icon: MessageSquareText,
        badge: counts.inquiries > 0 ? String(counts.inquiries) : undefined,
        keywords: "waitlist coming soon messages bespoke",
      },
      {
        label: "Store Banners",
        href: "/admin/banners",
        icon: LayoutTemplate,
        keywords: "hero images visuals homepage sections",
      },
      {
        label: "Media Library",
        href: "/admin/media",
        icon: ImageIcon,
        keywords: "photos cloudinary uploads lookbook",
      },
      {
        label: "Settings",
        href: "/admin/settings",
        icon: Settings,
        keywords: "contact whatsapp gst purity health",
      },
    ],
    [counts]
  );

  const quickMatches = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    return NAV_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.keywords.includes(q)
    );
  }, [quickQuery, NAV_ITEMS]);

  const activeTitle =
    PAGE_TITLES[pathname] ||
    NAV_ITEMS.find((n) => n.href !== "/admin" && pathname.startsWith(n.href))?.label ||
    "Admin Workspace";

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
      // ignore
    }
    router.push("/admin/login");
  };

  const initials = adminUser.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#141311] text-white flex flex-col items-center justify-center gap-4">
        <img
          src="/soovarna-logo-light.png"
          alt="Soovarna Jewels"
          className="h-10 w-auto object-contain opacity-90 animate-pulse"
        />
        <p className="text-xs text-stone-400 tracking-wide">Opening Admin Workspace...</p>
      </div>
    );
  }

  const SidebarContent = ({ mobile = false }: { mobile?: boolean }) => (
    <div className="flex flex-col justify-between h-full">
      <div>
        {/* Brand Header */}
        <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between">
          <Link
            href="/admin"
            onClick={() => mobile && setIsMobileNavOpen(false)}
            className="block space-y-1"
          >
            <img
              src="/soovarna-logo-light.png"
              alt="Soovarna Jewels"
              className="h-8 w-auto object-contain"
            />
            <p className="text-[10px] tracking-[0.2em] uppercase text-amber-300/80 font-medium">
              Admin Workspace
            </p>
          </Link>
          {mobile && (
            <button
              onClick={() => setIsMobileNavOpen(false)}
              className="p-2 text-stone-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Primary CTA */}
        <div className="p-4">
          <Link
            href="/admin/products?action=new"
            onClick={() => mobile && setIsMobileNavOpen(false)}
            className="w-full bg-amber-400 hover:bg-amber-300 text-[#141311] font-semibold py-2.5 px-4 text-xs tracking-wide rounded-xl transition-all shadow-xs flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4 stroke-[2.25]" />
            <span>Add New Jewelry</span>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="px-3 space-y-1 mt-1">
          <p className="px-3 text-[11px] font-medium text-stone-400 mb-2">Menu</p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => mobile && setIsMobileNavOpen(false)}
                className={`flex items-center justify-between px-3.5 py-2.5 text-sm rounded-xl transition-all ${
                  isActive
                    ? "bg-white/[0.12] text-white font-medium shadow-2xs"
                    : "text-stone-300 hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? "text-amber-300" : "text-stone-400"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${
                      isActive
                        ? "bg-amber-400 text-[#141311]"
                        : "bg-white/10 text-stone-200"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile & Storefront Link */}
      <div className="p-4 border-t border-white/[0.08] space-y-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between w-full px-3.5 py-2.5 text-xs text-stone-200 hover:text-white bg-white/[0.06] hover:bg-white/[0.1] rounded-xl transition-colors font-medium"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
            <span>Open Live Store</span>
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
        </Link>

        <div className="flex items-center justify-between px-1 pt-1">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-amber-400/20 border border-amber-300/30 flex items-center justify-center text-amber-200 text-xs font-semibold shrink-0">
              {initials || "AD"}
            </div>
            <div className="leading-tight min-w-0">
              <p className="text-xs font-medium text-white truncate">{adminUser.name}</p>
              <p className="text-[11px] text-stone-400 truncate">{adminUser.role}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 text-stone-400 hover:text-rose-300 hover:bg-white/[0.06] rounded-lg transition-colors cursor-pointer"
            title="Sign Out"
            aria-label="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#181715] flex font-sans antialiased selection:bg-amber-200 selection:text-[#141311]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-68 bg-[#141311] text-white flex-col shrink-0 border-r border-black/10 sticky top-0 h-screen z-40">
        <SidebarContent />
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-16 bg-white/90 backdrop-blur-md border-b border-stone-200/80 px-4 sm:px-6 md:px-10 flex items-center justify-between sticky top-0 z-30">
          {/* Left: Mobile Menu + Current Page Title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileNavOpen(true)}
              className="lg:hidden p-2 text-stone-700 hover:text-black hover:bg-stone-100 rounded-lg transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-base sm:text-lg font-medium text-stone-900 leading-tight">
                {activeTitle}
              </h2>
            </div>
          </div>

          {/* Right: Quick Jump Search, Notifications & View Store */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Working Quick Jump Search */}
            <div className="relative hidden md:block w-64">
              <div className="flex items-center gap-2 bg-stone-100 border border-stone-200/80 focus-within:border-stone-400 focus-within:bg-white py-2 px-3 rounded-xl transition-all">
                <Search className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Jump to section..."
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  className="w-full bg-transparent text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none"
                />
                {quickQuery && (
                  <button
                    type="button"
                    onClick={() => setQuickQuery("")}
                    className="text-stone-400 hover:text-stone-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {quickMatches.length > 0 && (
                <div className="absolute right-0 mt-2 w-full bg-white border border-stone-200 rounded-xl shadow-lg py-1.5 z-50">
                  {quickMatches.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() => {
                          setQuickQuery("");
                          router.push(item.href);
                        }}
                        className="w-full px-3.5 py-2 text-left text-xs text-stone-700 hover:bg-stone-100 hover:text-stone-950 flex items-center gap-2.5 cursor-pointer"
                      >
                        <Icon className="w-3.5 h-3.5 text-amber-600" />
                        <span className="font-medium">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsNotificationsOpen((prev) => !prev)}
                className="relative p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
                title="Activity Summary"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {(counts.orders > 0 || counts.inquiries > 0) && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-amber-500" />
                )}
              </button>

              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-stone-200 rounded-xl shadow-lg p-4 z-50 space-y-3">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                    <span className="text-xs font-semibold text-stone-900">Store Activity</span>
                    <button
                      type="button"
                      onClick={() => setIsNotificationsOpen(false)}
                      className="text-stone-400 hover:text-stone-700"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="space-y-2 text-xs">
                    <Link
                      href="/admin/inquiries"
                      onClick={() => setIsNotificationsOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-stone-50 hover:bg-stone-100 transition-colors"
                    >
                      <span className="text-stone-700">Client Inquiries &amp; Waitlist</span>
                      <span className="font-semibold text-stone-900">{counts.inquiries}</span>
                    </Link>
                    <Link
                      href="/admin/orders"
                      onClick={() => setIsNotificationsOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-stone-50 hover:bg-stone-100 transition-colors"
                    >
                      <span className="text-stone-700">Total Store Orders</span>
                      <span className="font-semibold text-stone-900">{counts.orders}</span>
                    </Link>
                    <Link
                      href="/admin/products"
                      onClick={() => setIsNotificationsOpen(false)}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-stone-50 hover:bg-stone-100 transition-colors"
                    >
                      <span className="text-stone-700">Published Products</span>
                      <span className="font-semibold text-stone-900">{counts.products}</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-stone-800 hover:text-black border border-stone-200 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-50 transition-colors"
            >
              <span>View Store</span>
              <ExternalLink className="w-3.5 h-3.5 text-stone-500" />
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileNavOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileNavOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-72 bg-[#141311] text-white h-full z-10 shadow-2xl"
            >
              <SidebarContent mobile />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
