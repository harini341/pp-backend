import express from "express";

const router = express.Router();

// TEMP TEST ROUTE
router.get("/", (req, res) => {
  res.json({ message: "Menu API Working 🍕" });
});

export default router;