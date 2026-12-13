import mongoose, { Model } from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    email: { type: String, required: [true, "Email is required"], trim: true, lowercase: true },
    phone: { type: String, default: "N/A", trim: true },
    inquiryType: { type: String, default: "general" },
    message: { type: String, required: [true, "Inquiry message is required"], trim: true },
    status: {
      type: String,
      enum: ["New", "In Discussion", "CAD Dispatched", "Closed"],
      default: "New",
    },
    adminNotes: String,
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

inquirySchema.index({ status: 1, createdAt: -1 });

const Inquiry: Model<any> =
  mongoose.models.Inquiry || mongoose.model("Inquiry", inquirySchema);

export default Inquiry;
