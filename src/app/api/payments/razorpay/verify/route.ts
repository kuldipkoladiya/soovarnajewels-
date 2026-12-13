import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import { verifyRazorpaySignature } from "@/lib/payments";

export async function POST(req: NextRequest) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderNumber } =
      await req.json();

    if (!razorpay_order_id || !razorpay_payment_id) {
      return NextResponse.json(
        { success: false, message: "Incomplete payment verification payload." },
        { status: 400 }
      );
    }

    const isValid = verifyRazorpaySignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!isValid) {
      return NextResponse.json(
        { success: false, message: "Invalid payment signature verification failed." },
        { status: 400 }
      );
    }

    if (orderNumber) {
      await connectDB();
      await Order.findOneAndUpdate(
        { orderNumber },
        {
          $set: {
            paymentStatus: "Paid",
            "paymentGatewayDetails.gateway": "Razorpay",
            "paymentGatewayDetails.razorpayOrderId": razorpay_order_id,
            "paymentGatewayDetails.razorpayPaymentId": razorpay_payment_id,
            "paymentGatewayDetails.razorpaySignature": razorpay_signature,
          },
        }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Payment successfully verified and captured.",
      paymentId: razorpay_payment_id,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Verification failed" },
      { status: 500 }
    );
  }
}
