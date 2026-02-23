import express from "express";
import {
  analyzeCode,
  debugCode,
  getHistory,
} from "../controllers/reviewController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/analyze", protect, analyzeCode);
router.post("/debug", protect, debugCode);
router.get("/history", protect, getHistory);

export default router;