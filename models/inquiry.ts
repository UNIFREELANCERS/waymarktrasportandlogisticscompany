import mongoose, { Schema } from "mongoose";

const InquirySchema = new Schema(
  {
    type: { type: String, enum: ["quote", "contact"], required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, trim: true, maxlength: 40 },
    company: { type: String, trim: true, maxlength: 120 },
    pickup: { type: String, trim: true, maxlength: 180 },
    destination: { type: String, trim: true, maxlength: 180 },
    service: { type: String, trim: true, maxlength: 80 },
    date: { type: String, maxlength: 10 },
    cargo: { type: String, trim: true, maxlength: 2000 },
    message: { type: String, required: true, trim: true, maxlength: 3000 },
    status: { type: String, enum: ["new", "in_progress", "resolved"], default: "new", index: true },
  },
  { timestamps: true },
);

export const Inquiry =
  mongoose.models.Inquiry || mongoose.model("Inquiry", InquirySchema);
