import { Cart } from "../models/Cart.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");

  res.json(new ApiResponse(true, "Cart fetched", cart));
};

export const addToCart = async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });

  cart.items.push(req.body);
  await cart.save();

  res.json(new ApiResponse(true, "Item added", cart));
};

export const removeFromCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });

  cart.items = cart.items.filter(
    (item) => item.product.toString() !== req.params.productId
  );

  await cart.save();

  res.json(new ApiResponse(true, "Item removed", cart));
};