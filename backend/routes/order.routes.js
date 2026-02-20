import express from "express";
import {
  createOrder,
  getMyOrders
} from "../controllers/order.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { updateOrderStatus } from "../controllers/order.controller.js";
import { authorize } from "../middleware/role.middleware.js";

router.put(
  "/:id/status",
  protect,
  authorize("vendor", "admin"),
  updateOrderStatus
);

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/my", protect, getMyOrders);
router.post("/checkout", protect, checkout);

export default router;