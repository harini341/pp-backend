import express from "express";
import {
  placeOrder,
  getOrders,
  updateStatus,
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/", placeOrder);
router.get("/", getOrders);
router.put("/:id", updateStatus);

export default router;