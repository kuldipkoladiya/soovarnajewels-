import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product, { normalizeProduct, resolveProductPricing } from "@/models/Product";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

function buildLookupQuery(id: string) {
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
  const orConditions: Record<string, any>[] = [
    { customId: id },
    { id },
    { sku: id },
  ];
  if (isObjectId) {
    orConditions.push({ _id: id });
  }
  return { $or: orConditions };
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;
    const doc = await Product.findOne(buildLookupQuery(id));
    if (!doc) {
      return NextResponse.json(
        { success: false, message: "Jewelry piece not found in catalog." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: normalizeProduct(doc) });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch product" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin authorization required." },
        { status: 401 }
      );
    }

    await connectDB();
    const { id } = await params;
    const updates = await req.json();
    const cleanUpdates = { ...updates };
    delete cleanUpdates._id;

    if (
      cleanUpdates.price != null ||
      cleanUpdates.originalPrice != null ||
      cleanUpdates.sellingPrice != null
    ) {
      const pricing = resolveProductPricing({
        price: cleanUpdates.price,
        originalPrice: cleanUpdates.originalPrice,
        sellingPrice: cleanUpdates.sellingPrice,
      });
      cleanUpdates.price = pricing.price;
      cleanUpdates.originalPrice = pricing.originalPrice;
      cleanUpdates.sellingPrice = pricing.sellingPrice;
      cleanUpdates.discountPercent = pricing.discountPercent;
    }

    const updated = await Product.findOneAndUpdate(
      buildLookupQuery(id),
      { $set: cleanUpdates },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Product details updated successfully.",
      data: normalizeProduct(updated),
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin authorization required." },
        { status: 401 }
      );
    }

    await connectDB();
    const { id } = await params;
    await Product.findOneAndDelete(buildLookupQuery(id));

    return NextResponse.json({
      success: true,
      message: "Product retired from atelier collection.",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to delete product" },
      { status: 500 }
    );
  }
}
