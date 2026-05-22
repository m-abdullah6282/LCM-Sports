const express = require("express");
const router = express.Router();
const { processPayment, getPaymentByOrder } = require("../controllers/payment.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.post("/", auth, role("customer", "admin"), processPayment);
router.get("/:orderId", auth, getPaymentByOrder);

module.exports = router;