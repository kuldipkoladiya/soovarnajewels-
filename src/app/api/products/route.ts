import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product, { normalizeProduct, resolveProductPricing } from "@/models/Product";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = req.nextUrl;
    const category = searchParams.get("category");
    const materialCategory = searchParams.get("materialCategory");
    const search = searchParams.get("search");
    const featured = searchParams.get("featured");
    const sort = searchParams.get("sort");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");

    const query: Record<string, any> = {};

    if (category && category !== "all") {
      query.category = new RegExp(`^${category}$`, "i");
    }
    if (materialCategory && materialCategory !== "all") {
      query.materialCategory = materialCategory.toLowerCase();
    }
    if (featured === "true") {
      query.featured = true;
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { sku: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }
    if (minPrice || maxPrice) {
      const priceFilter: Record<string, number> = {};
      if (minPrice) priceFilter.$gte = Number(minPrice);
      if (maxPrice) priceFilter.$lte = Number(maxPrice);
      query.$or = [{ price: priceFilter }, { sellingPrice: priceFilter }];
    }

    let q = Product.find(query);
    if (sort === "price-asc") q = q.sort({ price: 1, sellingPrice: 1 });
    else if (sort === "price-desc") q = q.sort({ price: -1, sellingPrice: -1 });
    else if (sort === "rating") q = q.sort({ rating: -1 });
    else q = q.sort({ createdAt: -1 });

    const rawDocs = await q.exec();
    const products = rawDocs.map(normalizeProduct);

    return NextResponse.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin authorization required." },
        { status: 401 }
      );
    }

    await connectDB();
    const body = await req.json();
    const {
      name,
      category,
      materialCategory,
      price,
      originalPrice,
      sellingPrice,
      description,
      images,
      image,
      metals,
      carats,
      specs,
      featured,
      sku,
    } = body;

    if (!name) {
      return NextResponse.json(
        { success: false, message: "Product name is required." },
        { status: 400 }
      );
    }

    const pricing = resolveProductPricing({ price, originalPrice, sellingPrice });
    const customId =
      (sku || name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      Date.now().toString().slice(-4);

    const newProductData = {
      customId,
      id: customId,
      sku: sku || customId,
      name,
      category: category || "Jewelry",
      materialCategory: (materialCategory || "handcrafted").toLowerCase(),
      price: pricing.price,
      originalPrice: pricing.originalPrice,
      sellingPrice: pricing.sellingPrice,
      discountPercent: pricing.discountPercent,
      rating: 5.0,
      reviewsCount: 1,
      description:
        description ||
        "Exquisite luxury jewelry hand-crafted at Soovarna atelier.",
      images:
        images && images.length
          ? images
          : image
          ? [image]
          : ["/editorial_left.jpg"],
      image:
        image || (images && images.length ? images[0] : "/editorial_left.jpg"),
      metals: metals || ["Antique Gold Finish"],
      carats: carats || ["Standard"],
      specs: specs || {},
      featured: Boolean(featured),
    };

    const saved = await Product.create(newProductData);

    return NextResponse.json(
      {
        success: true,
        message: "Jewelry creation successfully added to collection.",
        data: normalizeProduct(saved),
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to create product" },
      { status: 500 }
    );
  }
}
