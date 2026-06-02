
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Load env FIRST
dotenv.config();

import { connectDB } from "./config/db.js";

// Connect DB safely (IMPORTANT: wait for connection)
connectDB();

// Routes
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

/* ========================
   MIDDLEWARE
======================== */
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/* ========================
   ROUTES
======================== */
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/payment", paymentRoutes);

/* ========================
   HEALTH CHECK
======================== */
app.get("/", (req, res) => {
  res.send("🍕 Pizza Palace Backend Running");
});

/* ========================
   START SERVER ONLY AFTER DB
======================== */
const startServer = async () => {
  try {
    await connectDB(); // ensure DB is connected first

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} 🍕`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
};

startServer();