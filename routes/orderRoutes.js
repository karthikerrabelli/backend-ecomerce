const express = require("express");
const auth = require("../middleware/authMiddleware");
const {
  placeOrder,
  getUserOrders
} = require("../controllers/orderController");

const router = express.Router();

router.post("/",auth, placeOrder);
router.get("/", auth, getUserOrders);

module.exports = router;