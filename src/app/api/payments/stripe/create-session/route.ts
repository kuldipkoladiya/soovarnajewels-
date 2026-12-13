import { NextRequest, NextResponse } from "next/server";
import { createStripeCheckoutSession } from "@/lib/payments";

export async function POST(req: NextRequest) {
  try {
    const { items, orderNumber, customerEmail, clientUrl } = await req.json();
    if (!items || !items.length || !orderNumber) {
      return NextResponse.json(
        { success: false, message: "Missing items or order reference for Stripe checkout." },
        { status: 400 }
      );
    }

    const origin = clientUrl || req.nextUrl.origin;
    const session = await createStripeCheckoutSession({
      lineItems: items,
      orderNumber,
      customerEmail: customerEmail || "client@soovarnajewels.com",
      clientUrl: origin,
    });

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      url: session.url,
      publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || "pk_test_mock_dummy",
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to initialize Stripe checkout." },
      { status: 500 }
    );
  }
}
