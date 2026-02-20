import mongoose from "mongoose";

const commissionSchema = new mongoose.Schema(
  {
    vendor: { type: mongoose.Schema.Types.ObjectId, ref: "VendorProfile" },
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order" },
    commissionAmount: Number,
    platformFee: Number
  },
  { timestamps: true }
);

export const Commission = mongoose.model("Commission", commissionSchema);