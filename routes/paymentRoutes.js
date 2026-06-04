import express from "express";
import Razorpay from "razorpay";

const router = express.Router();
console.log(process.env.RAZORPAY_KEY_ID);
console.log(process.env.RAZORPAY_KEY_SECRET);

const razorpay = new Razorpay({
  key_id: "rzp_test_SwY4dCktzc8eur",
  key_secret: "iHuYlYQRy7GnVqgDD327Kmyo",
});

router.post("/create-order", async (req, res) => {
  try {
    const options = {
      amount: req.body.amount * 100,
      currency: "INR",
      receipt: "receipt_order",
    };

    const order = await razorpay.orders.create(options);

    res.json(order);
  } catch (error) {
    res.status(500).json(error);
  }
});



export default router;
