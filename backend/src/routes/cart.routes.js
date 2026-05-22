const express = require("express");
const router = express.Router();
const {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
} = require("../controllers/cart.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.get("/", auth, role("customer", "admin"), getCart);
router.post("/", auth, role("customer", "admin"), addToCart);
router.put("/:itemId", auth, role("customer", "admin"), updateCartItem);
router.delete("/clear", auth, role("customer", "admin"), clearCart);
router.delete("/:itemId", auth, role("customer", "admin"), removeCartItem);

module.exports = router;