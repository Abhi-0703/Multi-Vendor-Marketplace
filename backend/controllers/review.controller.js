import { Review } from "../models/Review.js";
import { Product } from "../models/Product.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const addReview = async (req, res) => {
  const { productId, rating, comment } = req.body;

  await Review.create({
    product: productId,
    user: req.user._id,
    rating,
    comment
  });

  const reviews = await Review.find({ product: productId });

  const avg =
    reviews.reduce((acc, item) => acc + item.rating, 0) / reviews.length;

  await Product.findByIdAndUpdate(productId, {
    averageRating: avg,
    numReviews: reviews.length
  });

  res.status(201).json(new ApiResponse(true, "Review added"));
};

export const getProductReviews = async (req, res) => {
  const reviews = await Review.find({
    product: req.params.productId
  }).populate("user", "name");

  res.json(new ApiResponse(true, "Reviews fetched", reviews));
};