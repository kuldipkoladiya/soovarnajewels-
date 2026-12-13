import mongoose, { Model } from "mongoose";

const productSchema = new mongoose.Schema(
  {
    customId: { type: String, sparse: true },
    name: { type: String, required: [true, "Product name is required"], trim: true },
    sku: { type: String, trim: true },
    category: { type: String, default: "Jewelry", trim: true },
    materialCategory: { type: String, default: "handcrafted", trim: true },
    price: { type: Number, default: 0, min: 0 },
    originalPrice: { type: Number, default: 0, min: 0 },
    sellingPrice: { type: Number, min: 0 },
    discountPercent: { type: Number, default: 0, min: 0, max: 100 },
    costPrice: { type: Number, min: 0 },
    profitMargin: { type: Number },
    currentStock: { type: Number, default: 1 },
    rating: { type: Number, default: 5.0, min: 0, max: 5 },
    reviewsCount: { type: Number, default: 0 },
    image: { type: String },
    images: { type: [String], default: [] },
    metals: { type: [String], default: [] },
    carats: { type: [String], default: [] },
    description: {
      type: String,
      default: "Handcrafted fine luxury jewelry designed with exquisite craftsmanship.",
      trim: true,
    },
    specs: { type: mongoose.Schema.Types.Mixed, default: {} },
    inStock: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    strict: false,
  }
);

productSchema.index({ name: "text", description: "text" });

export function resolveProductPricing(input: {
  price?: number | string | null;
  originalPrice?: number | string | null;
  sellingPrice?: number | string | null;
}) {
  const rawPrice = Number(input.price || 0);
  const rawOriginal = Number(input.originalPrice || 0);
  const rawSelling = Number(input.sellingPrice || 0);

  const mrp = rawOriginal > 0 ? rawOriginal : rawPrice;
  const sell = rawSelling > 0 ? rawSelling : rawPrice;

  if (mrp > 0 && sell > 0 && mrp > sell) {
    const discountPercent = Math.round(((mrp - sell) / mrp) * 100);
    return {
      price: sell,
      sellingPrice: sell,
      originalPrice: mrp,
      discountPercent,
    };
  }

  const finalPrice = sell > 0 ? sell : mrp;
  return {
    price: finalPrice,
    sellingPrice: finalPrice,
    originalPrice: 0,
    discountPercent: 0,
  };
}

export function normalizeProduct(doc: any) {
  if (!doc) return null;
  const obj = typeof doc.toObject === "function" ? doc.toObject() : { ...doc };
  const id = obj.customId || obj.id || obj._id?.toString() || "";
  const pricing = resolveProductPricing({
    price: obj.price != null && obj.price > 0 ? obj.price : obj.costPrice,
    originalPrice: obj.originalPrice,
    sellingPrice: obj.sellingPrice,
  });

  let images: string[] =
    Array.isArray(obj.images) && obj.images.length > 0 ? obj.images : [];
  if (images.length === 0 && obj.image) {
    images = [obj.image];
  }
  if (images.length === 0) {
    images = ["/editorial_left.jpg"];
  }

  let materialCategory = obj.materialCategory;
  if (!materialCategory) {
    const combined = `${obj.name || ""} ${obj.category || ""} ${obj.sku || ""}`.toLowerCase();
    if (combined.includes("bridal") || combined.includes("polki") || combined.includes("kundan")) {
      materialCategory = "bridal";
    } else if (combined.includes("statement") || combined.includes("everyday")) {
      materialCategory = "statement";
    } else {
      materialCategory = "handcrafted";
    }
  }

  return {
    ...obj,
    id,
    _id: obj._id?.toString() || id,
    customId: id,
    name: obj.name || "Bespoke Jewelry Piece",
    category: obj.category || "Jewelry",
    materialCategory,
    price: pricing.price,
    sellingPrice: pricing.sellingPrice,
    originalPrice: pricing.originalPrice || undefined,
    discountPercent: pricing.discountPercent,
    images,
    metals:
      obj.metals && obj.metals.length
        ? obj.metals
        : [
            materialCategory === "bridal"
              ? "22K Micron Gold Polki"
              : materialCategory === "statement"
              ? "Anti-Tarnish Matte Finish"
              : "Antique Handcrafted Finish",
          ],
    carats: obj.carats && obj.carats.length ? obj.carats : ["Standard"],
    description:
      obj.description ||
      `Exquisite ${obj.name || "handcrafted jewelry piece"} meticulously hand-finished for timeless refinement.`,
    specs: obj.specs || {
      Finish:
        materialCategory === "bridal"
          ? "22K Micron Gold Polki"
          : materialCategory === "statement"
          ? "Tarnish-Resistant Artisan Finish"
          : "Handcrafted Antique Finish",
      Craft: "Surat Handcrafted Atelier",
    },
    rating: obj.rating || 5.0,
    reviewsCount: obj.reviewsCount || 1,
    featured: Boolean(obj.featured),
    inStock: obj.inStock !== false && (obj.currentStock == null || obj.currentStock > 0),
  };
}

const Product: Model<any> =
  mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;
