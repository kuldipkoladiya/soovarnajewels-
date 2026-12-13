/**
 * SOOVARNA FINE JEWELS - FRONTEND API CLIENT SERVICE
 * Connects directly with built-in Next.js App Router API routes (/api/*)
 */

const API_BASE_URL = "/api";

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  count?: number;
  data?: T;
  [key: string]: any;
}

async function request<T = any>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers: HeadersInit = {
    ...options.headers,
  };

  if (!(options.body instanceof FormData)) {
    (headers as Record<string, string>)["Content-Type"] = "application/json";
  }

  const res = await fetch(url, {
    ...options,
    headers,
    credentials: "include",
  });

  const data = await res.json();
  return data;
}

// ==========================================
// 1. SITE VISUALS & BANNER APIS
// ==========================================
export const bannerApi = {
  getVisuals: async () => {
    return request<ApiResponse>("/banners");
  },
  updateVisuals: async (updates: any) => {
    return request<ApiResponse>("/banners", {
      method: "PUT",
      body: JSON.stringify(updates),
    });
  },
  resetVisuals: async () => {
    return request<ApiResponse>("/banners/reset", {
      method: "POST",
    });
  },
};

// ==========================================
// 2. MEDIA VAULT & CLOUDINARY UPLOAD APIS
// ==========================================
export const mediaApi = {
  getAll: async (category?: string, search?: string) => {
    const params = new URLSearchParams();
    if (category && category !== "all") params.append("category", category);
    if (search) params.append("search", search);
    return request<ApiResponse>(`/media?${params.toString()}`);
  },
  upload: async (file: File, title: string, category: string) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("category", category);

    return request<ApiResponse>("/media/upload", {
      method: "POST",
      body: formData,
    });
  },
  createUrl: async (payload: {
    title: string;
    url: string;
    category: string;
    dimensions?: string;
    size?: string;
  }) => {
    return request<ApiResponse>("/media", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  delete: async (id: string) => {
    return request<ApiResponse>(`/media/${id}`, {
      method: "DELETE",
    });
  },
};

// ==========================================
// 3. PRODUCT CATALOG APIS
// ==========================================
export const productApi = {
  getAll: async (params?: {
    category?: string;
    materialCategory?: string;
    featured?: boolean;
    search?: string;
    sort?: string;
  }) => {
    const query = new URLSearchParams();
    if (params?.category) query.append("category", params.category);
    if (params?.materialCategory) query.append("materialCategory", params.materialCategory);
    if (params?.featured) query.append("featured", "true");
    if (params?.search) query.append("search", params.search);
    if (params?.sort) query.append("sort", params.sort);

    return request<ApiResponse>(`/products?${query.toString()}`);
  },
  getById: async (id: string) => {
    return request<ApiResponse>(`/products/${id}`);
  },
  create: async (productData: any) => {
    return request<ApiResponse>("/products", {
      method: "POST",
      body: JSON.stringify(productData),
    });
  },
  update: async (id: string, updates: any) => {
    return request<ApiResponse>(`/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    });
  },
  delete: async (id: string) => {
    return request<ApiResponse>(`/products/${id}`, {
      method: "DELETE",
    });
  },
};

// ==========================================
// 4. ORDERS & FULFILLMENT APIS
// ==========================================
export const orderApi = {
  getAll: async (filters?: { status?: string; paymentStatus?: string; search?: string }) => {
    const query = new URLSearchParams();
    if (filters?.status) query.append("status", filters.status);
    if (filters?.paymentStatus) query.append("paymentStatus", filters.paymentStatus);
    if (filters?.search) query.append("search", filters.search);

    return request<ApiResponse>(`/orders?${query.toString()}`);
  },
  getById: async (id: string) => {
    return request<ApiResponse>(`/orders/${id}`);
  },
  create: async (orderPayload: any) => {
    return request<ApiResponse>("/orders", {
      method: "POST",
      body: JSON.stringify(orderPayload),
    });
  },
  updateStatus: async (
    id: string,
    payload: { fulfillmentStatus?: string; paymentStatus?: string; trackingNumber?: string }
  ) => {
    return request<ApiResponse>(`/orders/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
  delete: async (id: string) => {
    return request<ApiResponse>(`/orders/${id}`, {
      method: "DELETE",
    });
  },
  purgeAll: async () => {
    return request<ApiResponse>("/orders", {
      method: "DELETE",
    });
  },
};

// ==========================================
// 5. PAYMENT GATEWAY APIS (STRIPE & RAZORPAY)
// ==========================================
export const paymentApi = {
  createRazorpayOrder: async (amount: number, receipt?: string, notes?: any) => {
    return request<ApiResponse>("/payments/razorpay/create-order", {
      method: "POST",
      body: JSON.stringify({ amount, receipt, notes }),
    });
  },
  verifyRazorpay: async (verificationData: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
    orderNumber?: string;
  }) => {
    return request<ApiResponse>("/payments/razorpay/verify", {
      method: "POST",
      body: JSON.stringify(verificationData),
    });
  },
  createStripeSession: async (payload: {
    items: any[];
    orderNumber: string;
    customerEmail: string;
    clientUrl?: string;
  }) => {
    return request<ApiResponse>("/payments/stripe/create-session", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
};

// ==========================================
// 6. BESPOKE INQUIRIES & APPOINTMENTS APIS
// ==========================================
export const inquiryApi = {
  getAll: async (filters?: { status?: string; type?: string }) => {
    const query = new URLSearchParams();
    if (filters?.status) query.append("status", filters.status);
    if (filters?.type) query.append("type", filters.type);

    return request<ApiResponse>(`/inquiries?${query.toString()}`);
  },
  create: async (inquiryData: {
    name: string;
    email: string;
    phone?: string;
    inquiryType?: string;
    message: string;
  }) => {
    return request<ApiResponse>("/inquiries", {
      method: "POST",
      body: JSON.stringify(inquiryData),
    });
  },
  updateStatus: async (id: string, payload: { status?: string; adminNotes?: string }) => {
    return request<ApiResponse>(`/inquiries/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
  },
  delete: async (id: string) => {
    return request<ApiResponse>(`/inquiries/${id}`, {
      method: "DELETE",
    });
  },
  purgeAll: async () => {
    return request<ApiResponse>("/inquiries", {
      method: "DELETE",
    });
  },
};

// ==========================================
// 7. AUTH APIS (HTTP-ONLY COOKIE SESSION)
// ==========================================
export const authApi = {
  login: async (credentials: { email: string; password: string }) => {
    return request<ApiResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },
  register: async (userData: { name: string; email: string; password: string; phone?: string }) => {
    return request<ApiResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  },
  logout: async () => {
    return request<ApiResponse>("/auth/logout", {
      method: "POST",
    });
  },
  getMe: async () => {
    return request<ApiResponse>("/auth/me");
  },
};

// ==========================================
// 8. LIVE SERVER CART & WISHLIST APIS
// ==========================================
export const cartApi = {
  get: async () => {
    return request<ApiResponse>("/cart");
  },
  sync: async (payload: { items?: any[]; wishlist?: string[] }) => {
    return request<ApiResponse>("/cart", {
      method: "PUT",
      body: JSON.stringify(payload),
    });
  },
  clear: async () => {
    return request<ApiResponse>("/cart", {
      method: "DELETE",
    });
  },
};

// ==========================================
// 9. SYSTEM HEALTH API
// ==========================================
export const systemApi = {
  checkHealth: async () => {
    return request<ApiResponse>("/health");
  },
};
