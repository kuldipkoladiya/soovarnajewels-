import mongoose, { Model } from "mongoose";

const orderItemSchema = new mongoose.Schema({
  productId: String,
  productName: { type: String, required: true },
  category: String,
  materialCategory: String,
  metal: String,
  carat: String,
  size: String,
  engraving: String,
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  image: String,
});

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    customerName: { type: String, required: [true, "Customer name is required"], trim: true },
    customerEmail: { type: String, required: [true, "Customer email is required"], trim: true },
    customerPhone: { type: String, required: [true, "Customer phone is required"], trim: true },
    shippingAddress: { type: String, required: [true, "Shipping address is required"] },
    city: String,
    state: String,
    postalCode: String,
    country: { type: String, default: "India" },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true, min: 0 },
    currency: { type: String, default: "INR" },
    paymentMethod: { type: String, default: "Credit Card" },
    paymentStatus: { type: String, default: "Pending Verification" },
    fulfillmentStatus: {
      type: String,
      enum: [
        "Order Placed",
        "In CAD Bench",
        "Setting Diamonds",
        "Quality Inspection",
        "Dispatched",
        "Delivered",
      ],
      default: "Order Placed",
    },
    paymentGatewayDetails: {
      gateway: String,
      razorpayOrderId: String,
      razorpayPaymentId: String,
      razorpaySignature: String,
      stripeSessionId: String,
      stripePaymentIntentId: String,
    },
    trackingNumber: String,
    notes: String,
  },
  {
    timestamps: true,
    strict: false,
    toJSON: {
      virtuals: true,
      transform: function (_doc: any, ret: any) {
        ret.id = ret._id.toString();
        return ret;
      },
    },
  }
);

orderSchema.index({ customerEmail: 1 });
orderSchema.index({ createdAt: -1 });

const Order: Model<any> =
  mongoose.models.Order || mongoose.model("Order", orderSchema);

export default Order;
