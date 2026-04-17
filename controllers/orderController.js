const mongoose = require("mongoose");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

//  Place Order
exports.placeOrder = async (req, res) => {
  try {
   const userId = req.userId;
    //  Validate userId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const cart = await Cart.findOne({ userId });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalAmount = 0;

    //  Calculate total
    for (let item of cart.items) {
      const product = await Product.findById(item.productId);
      totalAmount += product.price * item.quantity;
    }

    //  Create Order
    const order = new Order({
      userId,
      items: cart.items,
      totalAmount
    });

    await order.save();

    //  Clear Cart after order
    cart.items = [];
    await cart.save();

    res.json({
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.userId;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const orders = await Order.find({ userId }).populate("items.productId");

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};