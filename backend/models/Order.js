import mongoose from "mongoose";
import { ORDER_STATUS, PAYMENT_STATUS } from "../utils/constants.js";

const orderSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    items: [
      {
        product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        vendor: { type: mongoose.Schema.Types.ObjectId, ref: "VendorProfile" },
        quantity: Number,
        price: Number
      }
    ],
    totalAmount: Number,
    paymentStatus: {
      type: String,
      enum: Object.values(PAYMENT_STATUS),
      default: PAYMENT_STATUS.PENDING
    },
    orderStatus: {
      type: String,
      enum: Object.values(ORDER_STATUS),
      default: ORDER_STATUS.PROCESSING
    },
    shippingAddress: Object,
    stripeSessionId: String,
    trackingNumber: String
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);