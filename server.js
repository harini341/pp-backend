// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import { connectDB } from "./config/db.js";

// dotenv.config();
// connectDB();

// const app = express();

// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/auth", (await import("./routes/authRoutes.js")).default);
// app.use("/api/orders", (await import("./routes/orderRoutes.js")).default);
// app.use("/api/menu", (await import("./routes/menuRoutes.js")).default);

// app.listen(process.env.PORT, () => {
//   console.log(`Server running on port ${process.env.PORT} 🍕`);
// });
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";

dotenv.config();
connectDB();

const app = express();

const PORT = process.env.PORT || 5000;

/* ========================
   MIDDLEWARE
======================== */
app.use(express.json());

// Allow React frontend to talk to backend
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/* ========================
   API ROUTES
======================== */
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/menu", menuRoutes);

/* ========================
   TEST ROUTE
======================== */
app.get("/", (req, res) => {
  res.send("🍕 Pizza Palace Backend Running");
});

/* ========================
   START SERVER
======================== */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🍕`);
});