"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import LoginModal from "@/components/LoginModal";
import SearchModal from "@/components/SearchModal";

export default function StoreLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin");

  if (isAdminRoute) {
    return <main className="min-h-screen bg-[#F4F5F7] text-[#111111]">{children}</main>;
  }

  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar />
      <main className="flex-1 pt-0">{children}</main>
      <Footer />
      <CartDrawer />
      <WhatsAppWidget />
      <LoginModal />
      <SearchModal />
    </>
  );
}
