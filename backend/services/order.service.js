import { Order } from "../models/Order.js";
import { PAYMENT_STATUS } from "../utils/constants.js";

export const markOrderPaid = async (orderId) => {
  const order = await Order.findById(orderId);

  order.paymentStatus = PAYMENT_STATUS.PAID;
  await order.save();

  return order;
};