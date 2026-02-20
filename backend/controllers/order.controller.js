import { Order } from "../models/Order.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { calculateCommission } from "../services/commission.service.js";
import { generateTrackingNumber } from "../utils/tracking.js";
import { ORDER_STATUS } from "../utils/constants.js";
import { createStripeSession } from "../services/payment.service.js";

export const checkout = async (req, res) => {
  const order = await Order.create({
    ...req.body,
    customer: req.user._id
  });

  const session = await createStripeSession(order);

  order.stripeSessionId = session.id;
  await order.save();

  res.json(
    new ApiResponse(true, "Stripe session created", {
      url: session.url
    })
  );
};

export const updateOrderStatus = async (req, res) => {
  const { status } = req.body;

  const order = await Order.findById(req.params.id);

  order.orderStatus = status;

  if (status === ORDER_STATUS.SHIPPED && !order.trackingNumber) {
    order.trackingNumber = generateTrackingNumber();
  }

  await order.save();

  res.json(new ApiResponse(true, "Order status updated", order));
};

export const createOrder = async (req, res) => {
  const order = await Order.create({
    ...req.body,
    customer: req.user._id
  });

  await calculateCommission(order);

  res.status(201).json(new ApiResponse(true, "Order placed", order));
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ customer: req.user._id });

  res.json(new ApiResponse(true, "Orders fetched", orders));
};