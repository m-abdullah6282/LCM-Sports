const express = require("express");
const router = express.Router();
const { getWishlist, addToWishlist, removeFromWishlist } = require("../controllers/wishlist.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.get("/", auth, role("customer", "admin"), getWishlist);
router.post("/", auth, role("customer", "admin"), addToWishlist);
router.delete("/:id", auth, role("customer", "admin"), removeFromWishlist);

module.exports = router;