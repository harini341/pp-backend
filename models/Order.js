import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  items: Array,
  status: {
    type: String,
    default: "Pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Order", orderSchema);