import { VendorProfile } from "../models/VendorProfile.js";
import { User } from "../models/User.js";
import { Order } from "../models/Order.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const getVendors = async (req, res) => {
  const vendors = await VendorProfile.find().populate("user");
  res.json(new ApiResponse(true, "Vendors list", vendors));
};

export const approveVendor = async (req, res) => {
  const vendor = await VendorProfile.findById(req.params.id);
  vendor.approvalStatus = "approved";
  await vendor.save();

  res.json(new ApiResponse(true, "Vendor approved"));
};

export const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(new ApiResponse(true, "Users list", users));
};

export const getAnalytics = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalOrders = await Order.countDocuments();

  res.json(
    new ApiResponse(true, "Analytics", {
      totalUsers,
      totalOrders
    })
  );
};