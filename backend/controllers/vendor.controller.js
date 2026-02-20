import { VendorProfile } from "../models/VendorProfile.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const applyVendor = async (req, res) => {
  const profile = await VendorProfile.create({
    user: req.user._id,
    storeName: req.body.storeName,
    description: req.body.description
  });

  res.status(201).json(new ApiResponse(true, "Application submitted", profile));
};

export const getVendorProfile = async (req, res) => {
  const profile = await VendorProfile.findOne({ user: req.user._id });

  res.json(new ApiResponse(true, "Vendor profile", profile));
};