import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin authorization required." },
        { status: 401 }
      );
    }

    await connectDB();
    const { searchParams } = req.nextUrl;
    const status = searchParams.get("status");
    const paymentStatus = searchParams.get("paymentStatus");
    const search = searchParams.get("search");

    const query: Record<string, any> = {};
    if (status && status !== "all") query.fulfillmentStatus = status;
    if (paymentStatus && paymentStatus !== "all") query.paymentStatus = paymentStatus;
    if (search) {
      query.$or = [
        { orderNumber: { $regex: search, $options: "i" } },
        { customerName: { $regex: search, $options: "i" } },
        { customerEmail: { $regex: search, $options: "i" } },
      ];
    }

    const orders = await Order.find(query).sort({ createdAt: -1 });
    return NextResponse.json({
      success: true,
      count: orders.length,
      data: orders,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const {
      orderNumber: providedOrderNumber,
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      city,
      state,
      postalCode,
      items,
      totalAmount,
      paymentMethod,
      paymentStatus,
      paymentGatewayDetails,
    } = body;

    if (!customerEmail || !customerName || !items || !items.length) {
      return NextResponse.json(
        { success: false, message: "Missing required order information." },
        { status: 400 }
      );
    }

    const orderNumber =
      providedOrderNumber || `SVN-${Math.floor(Math.random() * 90000) + 10000}`;

    const saved = await Order.create({
      orderNumber,
      customerName,
      customerEmail,
      customerPhone: customerPhone || "N/A",
      shippingAddress: shippingAddress || "Atelier Delivery",
      city: city || "Surat",
      state: state || "Gujarat",
      postalCode: postalCode || "395006",
      items,
      totalAmount: Number(totalAmount) || 0,
      paymentMethod: paymentMethod || "Credit Card",
      paymentStatus: paymentStatus || "Pending Verification",
      fulfillmentStatus: "Order Placed",
      paymentGatewayDetails: paymentGatewayDetails || {},
    });

    return NextResponse.json(
      {
        success: true,
        message: "Order placed successfully. Your bespoke jewelry is entering production.",
        data: saved,
      },
      { status: 201 }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to place order" },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin authorization required." },
        { status: 401 }
      );
    }

    await connectDB();
    await Order.deleteMany({});
    return NextResponse.json({ success: true, message: "All orders purged." });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to purge orders" },
      { status: 500 }
    );
  }
}
