import mongoose from "mongoose";

const vendorProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    storeName: String,
    description: String,
    approvalStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    },
    commissionRate: { type: Number, default: 10 },
    totalEarnings: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const VendorProfile = mongoose.model(
  "VendorProfile",
  vendorProfileSchema
);