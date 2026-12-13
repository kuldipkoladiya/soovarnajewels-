"use client";

import React, { useState, useEffect } from "react";
import { Search, Eye, X, ShoppingBag } from "lucide-react";
import { AdminOrder } from "@/data/adminData";
import { orderApi } from "@/services/api";
import { motion, AnimatePresence } from "framer-motion";

const ORDER_STAGES = [
  "all",
  "Order Placed",
  "In CAD Bench",
  "Setting Diamonds",
  "Quality Inspection",
  "Dispatched",
  "Delivered",
] as const;

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await orderApi.getAll();
      if (res && Array.isArray(res.data)) {
        setOrders(res.data);
      }
    } catch (e) {
      console.warn("Orders fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      !searchTerm.trim() ||
      ord.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ord.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || ord.fulfillmentStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleUpdateStatus = async (
    orderId: string,
    newStatus: AdminOrder["fulfillmentStatus"]
  ) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId || (ord as any)._id === orderId
          ? { ...ord, fulfillmentStatus: newStatus }
          : ord
      )
    );
    if (
      selectedOrder &&
      (selectedOrder.id === orderId || (selectedOrder as any)._id === orderId)
    ) {
      setSelectedOrder({ ...selectedOrder, fulfillmentStatus: newStatus });
    }

    try {
      await orderApi.updateStatus(orderId, { fulfillmentStatus: newStatus });
      await fetchOrders();
    } catch (e) {
      console.warn("Update status error:", e);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "Dispatched":
        return "bg-sky-50 text-sky-800 border-sky-200";
      case "Quality Inspection":
        return "bg-violet-50 text-violet-800 border-violet-200";
      case "Setting Diamonds":
      case "In CAD Bench":
        return "bg-amber-50 text-amber-800 border-amber-200";
      default:
        return "bg-stone-100 text-stone-700 border-stone-200";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal">
          Orders &amp; Fulfillment
        </h1>
        <p className="text-sm text-stone-500 mt-0.5">
          Track client purchases, update crafting stages, and view delivery details.
        </p>
      </div>

      {/* Filter Tabs & Search */}
      <div className="bg-white border border-stone-200/80 rounded-2xl p-4 space-y-4">
        <div className="relative w-full sm:max-w-sm">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by order #, customer name, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 pl-10 pr-4 text-xs text-stone-900 placeholder:text-stone-400 focus:bg-white focus:outline-none focus:border-stone-400"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {ORDER_STAGES.map((stage) => {
            const active = statusFilter === stage;
            return (
              <button
                key={stage}
                type="button"
                onClick={() => setStatusFilter(stage)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#141311] text-white"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200/70 hover:text-stone-900"
                }`}
              >
                {stage === "all" ? `All (${orders.length})` : stage}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table or Empty State */}
      {loading ? (
        <div className="bg-white border border-stone-200/80 rounded-2xl p-6 space-y-3 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-14 bg-stone-100 rounded-xl" />
          ))}
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white border border-stone-200/80 rounded-2xl p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-stone-900">
            {orders.length === 0 ? "No orders yet" : "No matching orders"}
          </h3>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            {orders.length === 0
              ? "When customers complete checkout on your storefront, their orders will appear here."
              : "Try clearing the search bar or choosing a different fulfillment stage."}
          </p>
        </div>
      ) : (
        <div className="bg-white border border-stone-200/80 rounded-2xl overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-stone-100 bg-stone-50/80 text-[11px] font-medium text-stone-500">
                  <th className="py-3.5 px-5">Order</th>
                  <th className="py-3.5 px-4">Customer</th>
                  <th className="py-3.5 px-4">Items</th>
                  <th className="py-3.5 px-4">Total</th>
                  <th className="py-3.5 px-4">Payment</th>
                  <th className="py-3.5 px-4">Stage</th>
                  <th className="py-3.5 px-5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700">
                {filteredOrders.map((ord) => (
                  <tr
                    key={ord.id || (ord as any)._id}
                    className="hover:bg-stone-50/70 transition-colors"
                  >
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-stone-900">#{ord.orderNumber}</p>
                      <p className="text-[11px] text-stone-400">{ord.createdAt}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-medium text-stone-900">{ord.customerName}</p>
                      <p className="text-[11px] text-stone-500">{ord.customerEmail}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="space-y-1">
                        {ord.items.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <span className="font-medium text-stone-900">
                              {item.productName}
                            </span>
                            <span className="text-[11px] text-stone-500 bg-stone-100 px-2 py-0.5 rounded-md">
                              {item.metal}
                              {item.carat !== "N/A" ? ` • ${item.carat}` : ""}
                            </span>
                          </div>
                        ))}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-sm font-semibold text-stone-900">
                      ₹{ord.totalAmount.toLocaleString("en-IN")}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-0.5 text-[11px] font-medium rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                        {ord.paymentStatus}
                      </span>
                      <p className="text-[11px] text-stone-400 mt-0.5">
                        {ord.paymentMethod}
                      </p>
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={ord.fulfillmentStatus}
                        onChange={(e) =>
                          handleUpdateStatus(
                            ord.id || (ord as any)._id,
                            e.target.value as AdminOrder["fulfillmentStatus"]
                          )
                        }
                        className={`text-xs font-medium px-3 py-1.5 border rounded-xl focus:outline-none cursor-pointer ${getStatusBadge(
                          ord.fulfillmentStatus
                        )}`}
                      >
                        <option value="Order Placed">Order Placed</option>
                        <option value="In CAD Bench">In CAD Bench</option>
                        <option value="Setting Diamonds">Setting Diamonds</option>
                        <option value="Quality Inspection">Quality Inspection</option>
                        <option value="Dispatched">Dispatched</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </td>

                    <td className="py-3.5 px-5 text-right">
                      <button
                        onClick={() => setSelectedOrder(ord)}
                        className="px-3 py-1.5 text-xs font-medium text-stone-700 hover:text-black border border-stone-200 hover:bg-stone-50 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="bg-white border border-stone-200 max-w-2xl w-full p-6 sm:p-8 relative space-y-6 shadow-2xl my-8 max-h-[90vh] overflow-y-auto rounded-2xl"
            >
              <div className="flex items-start justify-between border-b border-stone-100 pb-4">
                <div>
                  <p className="text-xs font-medium text-amber-700">Order Details</p>
                  <h3 className="font-serif text-2xl font-normal text-stone-900 mt-0.5">
                    Order #{selectedOrder.orderNumber}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 text-stone-400 hover:text-stone-800 hover:bg-stone-100 rounded-xl cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200/70 space-y-3 text-xs">
                <p className="font-semibold text-stone-800">Customer &amp; Shipping</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="text-stone-500 block">Customer</span>
                    <p className="font-medium text-stone-900 mt-0.5">
                      {selectedOrder.customerName}
                    </p>
                  </div>
                  <div>
                    <span className="text-stone-500 block">Phone</span>
                    <p className="font-medium text-stone-900 mt-0.5">
                      {selectedOrder.customerPhone}
                    </p>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-stone-500 block">Delivery Address</span>
                    <p className="font-medium text-stone-900 mt-0.5">
                      {selectedOrder.shippingAddress}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold text-stone-800">Items</p>
                <div className="divide-y divide-stone-100 border border-stone-200 rounded-xl overflow-hidden">
                  {selectedOrder.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-stone-100 border border-stone-200 rounded-xl overflow-hidden shrink-0">
                          <img
                            src={item.image}
                            alt={item.productName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-stone-900">
                            {item.productName}
                          </p>
                          <p className="text-xs text-stone-500">
                            {item.metal} • {item.size}
                            {item.engraving ? ` • Engraving: "${item.engraving}"` : ""}
                          </p>
                        </div>
                      </div>
                      <div className="text-right text-xs">
                        <p className="text-sm font-semibold text-stone-900">
                          ₹{item.price.toLocaleString("en-IN")}
                        </p>
                        <p className="text-stone-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-stone-100">
                <span className="text-sm text-stone-500">Total Amount</span>
                <span className="text-2xl font-semibold text-stone-900">
                  ₹{selectedOrder.totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
