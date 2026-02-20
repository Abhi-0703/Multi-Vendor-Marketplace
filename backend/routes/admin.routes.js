import express from "express";
import {
  getVendors,
  approveVendor,
  getUsers,
  getAnalytics
} from "../controllers/admin.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";

const router = express.Router();

router.use(protect, authorize("admin"));

router.get("/vendors", getVendors);
router.put("/vendors/:id/approve", approveVendor);
router.get("/users", getUsers);
router.get("/analytics", getAnalytics);

export default router;