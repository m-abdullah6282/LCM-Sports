const express = require("express");
const router = express.Router();
const {
  placeOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  cancelOrder,
} = require("../controllers/order.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const { orderValidator } = require("../validators/order.validator");

router.post("/", auth, role("customer", "admin"), orderValidator, placeOrder);
router.get("/my-orders", auth, role("customer", "admin"), getMyOrders);
router.get("/", auth, role("admin", "seller"), getAllOrders);
router.get("/:id", auth, getOrderById);
router.patch("/:id/status", auth, role("admin", "seller"), updateOrderStatus);
router.patch("/:id/cancel", auth, cancelOrder);

module.exports = router;