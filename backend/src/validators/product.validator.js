const { body } = require("express-validator");

const productValidator = [
  body("name").trim().notEmpty().withMessage("Product name is required"),
  body("price").isFloat({ min: 0 }).withMessage("Valid price is required"),
  body("stock").isInt({ min: 0 }).withMessage("Valid stock is required"),
  body("categoryId").notEmpty().withMessage("Category is required"),
];

module.exports = { productValidator };