const express = require("express");
const auth = require("../middleware/authMiddleware");
const {
  addToCart,
  getCart,
  removeFromCart,
  decreaseQuantity,
  updateQuantity
} = require("../controllers/cartController");

const router = express.Router();

router.post("/add",auth, addToCart);
router.get("/",auth, getCart);
router.delete("/remove", auth, removeFromCart);
router.post("/decrease",auth, decreaseQuantity);
router.post("/update", auth, updateQuantity);

module.exports = router;