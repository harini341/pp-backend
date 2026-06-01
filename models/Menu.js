import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
  name: String,
  price: Number,
  rating: Number,
  img: String,
  type: String, // pizza or cocktail
});

export default mongoose.model("Menu", menuSchema);