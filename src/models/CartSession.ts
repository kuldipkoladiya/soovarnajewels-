import mongoose, { Model } from "mongoose";

const cartSessionSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    userId: { type: String, sparse: true },
    items: { type: [mongoose.Schema.Types.Mixed], default: [] },
    wishlist: { type: [String], default: [] },
  },
  { timestamps: true }
);

const CartSession: Model<any> =
  mongoose.models.CartSession || mongoose.model("CartSession", cartSessionSchema);

export default CartSession;
