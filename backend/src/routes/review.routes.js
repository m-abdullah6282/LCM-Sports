const express = require("express");
const router = express.Router();
const { addReview, getProductReviews, deleteReview } = require("../controllers/review.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.get("/:productId", getProductReviews);
router.post("/:productId", auth, role("customer", "admin"), addReview);
router.delete("/:id", auth, deleteReview);

module.exports = router;