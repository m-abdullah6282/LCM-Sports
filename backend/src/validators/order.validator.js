const { body } = require("express-validator");

const orderValidator = [
  body("shippingAddress").trim().notEmpty().withMessage("Shipping address is required"),
  body("paymentMethod").isIn(["cod", "card", "jazzcash", "easypaisa"]).withMessage("Invalid payment method"),
];

module.exports = { orderValidator };