import { NextRequest, NextResponse } from "next/server";
import { createRazorpayOrder } from "@/lib/payments";

export async function POST(req: NextRequest) {
  try {
    const { amount, receipt, notes } = await req.json();
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { success: false, message: "Valid amount is required." },
        { status: 400 }
      );
    }

    const order = await createRazorpayOrder(amount, receipt, notes);
    return NextResponse.json({
      success: true,
      keyId: process.env.RAZORPAY_KEY_ID || "rzp_test_mock_key",
      order,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to initiate Razorpay transaction." },
      { status: 500 }
    );
  }
}
