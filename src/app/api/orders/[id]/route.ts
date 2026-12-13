import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

function buildOrderLookup(id: string) {
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(id);
  const orConditions: Record<string, any>[] = [{ orderNumber: id }];
  if (isObjectId) orConditions.push({ _id: id });
  return { $or: orConditions };
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;
    const order = await Order.findOne(buildOrderLookup(id));
    if (!order) {
      return NextResponse.json(
        { success: false, message: "Order not found." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: order });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch order" },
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
    await Order.findOneAndDelete(buildOrderLookup(id));
    return NextResponse.json({ success: true, message: "Order removed." });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to delete order" },
      { status: 500 }
    );
  }
}
