import Order from "../models/Order.js";

export const placeOrder = async (req, res) => {
  const order = await Order.create({
    items: req.body.items,
  });

  res.json(order);
};

export const getOrders = async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
};

export const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(id, { status });

  res.json(order);
};