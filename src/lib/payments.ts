import crypto from "crypto";
import Razorpay from "razorpay";
import Stripe from "stripe";

export function getRazorpayClient(): Razorpay | null {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return null;
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}

export function getStripeClient(): Stripe | null {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) return null;
  return new Stripe(secretKey);
}

export async function createRazorpayOrder(
  amountInINR: number,
  receipt?: string,
  notes: Record<string, string> = {}
) {
  const options = {
    amount: Math.round(amountInINR * 100),
    currency: "INR",
    receipt: receipt || `rec_${Date.now()}`,
    notes: {
      brand: "Soovarna Fine Jewels",
      ...notes,
    },
  };

  const razorpay = getRazorpayClient();
  const keyId = process.env.RAZORPAY_KEY_ID || "";

  if (!razorpay || keyId.includes("test_mock") || keyId.includes("soovarna_key_12345") || keyId === "your_razorpay_key_id") {
    return {
      id: `order_mock_${Date.now()}`,
      entity: "order",
      amount: options.amount,
      amount_paid: 0,
      amount_due: options.amount,
      currency: "INR",
      receipt: options.receipt,
      status: "created",
      attempts: 0,
      notes: options.notes,
      created_at: Math.floor(Date.now() / 1000),
    };
  }

  return await razorpay.orders.create(options);
}

export function verifyRazorpaySignature(
  razorpayOrderId: string,
  razorpayPaymentId: string,
  razorpaySignature: string
): boolean {
  if (razorpayOrderId?.startsWith("order_mock_")) {
    return true;
  }

  const secret = process.env.RAZORPAY_KEY_SECRET || "";
  if (!secret) return false;

  const generatedSignature = crypto
    .createHmac("sha256", secret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex");

  return generatedSignature === razorpaySignature;
}

export async function createStripeCheckoutSession({
  lineItems,
  orderNumber,
  customerEmail,
  clientUrl,
}: {
  lineItems: any[];
  orderNumber: string;
  customerEmail: string;
  clientUrl?: string;
}) {
  const domain = clientUrl || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const secretKey = process.env.STRIPE_SECRET_KEY || "";
  const stripe = getStripeClient();

  if (!stripe || secretKey.includes("Mock") || secretKey === "your_stripe_secret_key") {
    return {
      id: `cs_test_mock_${Date.now()}`,
      url: `${domain}/checkout?status=success&mock_stripe=true&orderRef=${orderNumber}`,
      payment_status: "unpaid",
    };
  }

  const formattedLineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = lineItems.map((item) => ({
    price_data: {
      currency: "inr",
      product_data: {
        name: item.productName || "Fine Jewelry Piece",
        images:
          item.image && item.image.startsWith("http")
            ? [item.image]
            : item.image && item.image.startsWith("/")
            ? [`${domain}${item.image}`]
            : [],
        description: `${item.metal || "Solid Precious Metal"} - ${item.size || "Standard"}`,
      },
      unit_amount: Math.round((item.price || 0) * 100),
    },
    quantity: item.quantity || 1,
  }));

  return await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: formattedLineItems,
    mode: "payment",
    customer_email: customerEmail,
    client_reference_id: orderNumber,
    metadata: { orderNumber },
    success_url: `${domain}/checkout?status=success&session_id={CHECKOUT_SESSION_ID}&orderRef=${orderNumber}`,
    cancel_url: `${domain}/checkout?status=cancelled&orderRef=${orderNumber}`,
  });
}
