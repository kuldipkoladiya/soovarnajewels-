export interface Product {
  id: string;
  name: string;
  category: string;
  materialCategory: "handcrafted" | "bridal" | "statement" | "imitation" | "gold" | "silver";
  price: number;
  originalPrice?: number;
  sellingPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  metals: string[];
  carats: string[];
  description: string;
  specs: {
    [key: string]: string;
  };
}

export const BRAND_CONFIG = {
  name: "SOOVARNA JEWELS",
  primaryBg: "#F8F7F4",
  primaryText: "#111111",
  secondaryText: "#77736D",
  darkBg: "#151515",
};

export const PRODUCTS: Product[] = [];

export const CATEGORIES = [
  { name: "HANDCRAFTED", slug: "handcrafted", image: "/editorial_left.jpg", fallback: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&auto=format&fit=crop&q=80" },
  { name: "BRIDAL & POLKI", slug: "bridal", image: "/001.jpg", fallback: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80" },
  { name: "STATEMENT", slug: "statement", image: "/earrings_product.jpg", fallback: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=800&auto=format&fit=crop&q=80" },
  { name: "RINGS", slug: "rings", image: "/ENGAGEMENT RINGS.jpg", fallback: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&auto=format&fit=crop&q=80" },
  { name: "BRACELETS", slug: "bracelets", image: "/bracelet_product.jpg", fallback: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80" },
  { name: "EARRINGS", slug: "earrings", image: "/DIAMOND EARRINGS.jpg", fallback: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=800&auto=format&fit=crop&q=80" },
  { name: "NECKLACES", slug: "necklaces", image: "/necklace_product.jpg", fallback: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80" }
];
