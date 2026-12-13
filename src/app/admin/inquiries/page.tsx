"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  Phone,
  Mail,
  MessageSquare,
  Trash2,
  MessageSquareText,
  Sparkles,
} from "lucide-react";
import { AdminInquiry } from "@/data/adminData";
import { inquiryApi } from "@/services/api";

const STATUS_FILTERS = ["all", "New", "In Discussion", "CAD Dispatched", "Closed"] as const;

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const res = await inquiryApi.getAll();
      if (res && Array.isArray(res.data)) {
        setInquiries(res.data);
      }
    } catch (e) {
      console.warn("Inquiries fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleUpdateStatus = async (
    inqId: string,
    newStatus: AdminInquiry["status"]
  ) => {
    setInquiries((prev) =>
      prev.map((inq) =>
        inq.id === inqId || (inq as any)._id === inqId
          ? { ...inq, status: newStatus }
          : inq
      )
    );

    try {
      await inquiryApi.updateStatus(inqId, { status: newStatus });
      await fetchInquiries();
    } catch (e) {
      console.warn("Update inquiry status error:", e);
    }
  };

  const handleDelete = async (inqId: string) => {
    if (confirm("Delete this inquiry record?")) {
      setInquiries((prev) =>
        prev.filter((i) => i.id !== inqId && (i as any)._id !== inqId)
      );
      try {
        await inquiryApi.delete(inqId);
        await fetchInquiries();
      } catch (e) {
        console.warn("Delete inquiry error:", e);
      }
    }
  };

  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch =
      !searchTerm.trim() ||
      inq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || inq.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal">
          Client Inquiries &amp; Waitlist
        </h1>
        <p className="text-sm text-stone-500 mt-0.5">
          View bespoke consultation requests and Coming Soon launch notifications.
        </p>
      </div>

      {/* Search & Status Filters */}
      <div className="bg-white border border-stone-200/80 rounded-2xl p-4 space-y-4">
        <div className="relative w-full sm:max-w-sm">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by client name, email, or message..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 pl-10 pr-4 text-xs text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:border-stone-400"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((st) => {
            const active = statusFilter === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#141311] text-white"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200/70 hover:text-stone-900"
                }`}
              >
                {st === "all" ? `All (${inquiries.length})` : st}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-pulse">
          {[1, 2].map((i) => (
            <div key={i} className="h-44 bg-white border border-stone-200 rounded-2xl" />
          ))}
        </div>
      ) : filteredInquiries.length === 0 ? (
        <div className="bg-white border border-stone-200/80 rounded-2xl p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
            <MessageSquareText className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-stone-900">
            {inquiries.length === 0 ? "No inquiries yet" : "No matching inquiries"}
          </h3>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            {inquiries.length === 0
              ? "When visitors request a launch notification from the Coming Soon showcase or book a bespoke consultation, they will appear here."
              : "Try adjusting your search or status filter."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredInquiries.map((inq) => {
            const isWaitlist = inq.inquiryType === "coming-soon-waitlist";
            const cleanPhone = (inq.phone || "").replace(/[^0-9]/g, "");
            return (
              <div
                key={inq.id || (inq as any)._id}
                className="bg-white border border-stone-200/80 rounded-2xl p-6 space-y-4 shadow-2xs flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-semibold text-stone-900 truncate">
                          {inq.name}
                        </h3>
                        {isWaitlist && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-medium text-amber-800 shrink-0">
                            <Sparkles className="w-2.5 h-2.5" />
                            Waitlist
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-stone-400 mt-0.5">{inq.createdAt}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          handleUpdateStatus(
                            inq.id || (inq as any)._id,
                            e.target.value as AdminInquiry["status"]
                          )
                        }
                        className="text-xs font-medium bg-stone-50 border border-stone-200 px-2.5 py-1.5 rounded-xl cursor-pointer focus:outline-none"
                      >
                        <option value="New">New</option>
                        <option value="In Discussion">In Discussion</option>
                        <option value="CAD Dispatched">CAD Dispatched</option>
                        <option value="Closed">Closed</option>
                      </select>

                      <button
                        onClick={() => handleDelete(inq.id || (inq as any)._id)}
                        className="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-stone-600">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <a href={`mailto:${inq.email}`} className="hover:underline truncate">
                        {inq.email}
                      </a>
                    </div>
                    {inq.phone && inq.phone !== "N/A" && (
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                        <a href={`tel:${inq.phone}`} className="hover:underline">
                          {inq.phone}
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="p-3.5 bg-stone-50 border border-stone-100 rounded-xl text-xs text-stone-700 leading-relaxed">
                    {inq.message}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-medium bg-stone-100 text-stone-600 px-2.5 py-1 rounded-full capitalize">
                    {(inq.inquiryType || "general").replace(/-/g, " ")}
                  </span>

                  {cleanPhone ? (
                    <a
                      href={`https://wa.me/${cleanPhone.startsWith("91") ? cleanPhone : `91${cleanPhone}`}?text=${encodeURIComponent(
                        `Hello ${inq.name}, regarding your inquiry with Soovarna Jewels...`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-emerald-700 hover:text-emerald-900"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Reply on WhatsApp</span>
                    </a>
                  ) : (
                    <a
                      href={`mailto:${inq.email}?subject=${encodeURIComponent(
                        "Soovarna Jewels — Launch Preview"
                      )}`}
                      className="inline-flex items-center gap-1.5 font-medium text-amber-800 hover:text-amber-950"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send Email</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
