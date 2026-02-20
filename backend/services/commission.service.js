import { Commission } from "../models/Commission.js";
import { VendorProfile } from "../models/VendorProfile.js";

export const calculateCommission = async (order) => {
  for (const item of order.items) {
    const vendor = await VendorProfile.findById(item.vendor);

    const platformFee =
      (item.price * item.quantity * vendor.commissionRate) / 100;

    const vendorAmount = item.price * item.quantity - platformFee;

    vendor.totalEarnings += vendorAmount;
    await vendor.save();

    await Commission.create({
      vendor: vendor._id,
      order: order._id,
      commissionAmount: vendorAmount,
      platformFee
    });
  }
};