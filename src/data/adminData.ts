export interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  items: {
    productName: string;
    category: string;
    materialCategory: "handcrafted" | "bridal" | "statement" | "imitation" | "gold" | "silver";
    metal: string;
    carat: string;
    size: string;
    engraving?: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  totalAmount: number;
  paymentMethod: "Credit Card" | "UPI / QR" | "Bank Wire";
  paymentStatus: "Paid" | "Pending Verification" | "Refunded";
  fulfillmentStatus: "Order Placed" | "In CAD Bench" | "Setting Diamonds" | "Quality Inspection" | "Dispatched" | "Delivered";
  trackingNumber?: string;
  createdAt: string;
}

export interface AdminInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  inquiryType:
    | "bespoke-ring"
    | "custom-carat"
    | "sizing-help"
    | "atelier-visit"
    | "order-status"
    | "coming-soon-waitlist"
    | "general";
  message: string;
  status: "New" | "In Discussion" | "CAD Dispatched" | "Closed";
  createdAt: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  category: "Banners" | "Handcrafted" | "Bridal & Polki" | "Statement" | "Lookbook";
  url: string;
  size: string;
  dimensions: string;
}

export const INITIAL_ADMIN_ORDERS: AdminOrder[] = [];
export const INITIAL_ADMIN_INQUIRIES: AdminInquiry[] = [];
export const INITIAL_MEDIA_ASSETS: MediaAsset[] = [];
