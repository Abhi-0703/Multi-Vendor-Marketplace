import { Product } from "../models/Product.js";
import { VendorProfile } from "../models/VendorProfile.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

export const createProduct = async (req, res, next) => {
  const vendor = await VendorProfile.findOne({ user: req.user._id });

  if (!vendor)
    return next(new ApiError(404, "Vendor profile not found"));

  if (vendor.approvalStatus !== "approved")
    return next(new ApiError(403, "Vendor not approved by admin"));

  const product = await Product.create({
    ...req.body,
    vendor: vendor._id
  });

  res.status(201).json(new ApiResponse(true, "Product created", product));
};

export const getProducts = async (req, res) => {
  const products = await Product.find().populate("vendor");

  res.json(new ApiResponse(true, "Products fetched", products));
};

export const getProduct = async (req, res) => {
  const product = await Product.findById(req.params.id).populate("vendor");

  res.json(new ApiResponse(true, "Product details", product));
};

export const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(new ApiResponse(true, "Product updated", product));
};

export const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json(new ApiResponse(true, "Product deleted"));
};