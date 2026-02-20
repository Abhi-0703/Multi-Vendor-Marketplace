import express from "express";
import {
  applyVendor,
  getVendorProfile
} from "../controllers/vendor.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/apply", protect, applyVendor);
router.get("/me", protect, getVendorProfile);

export default router;