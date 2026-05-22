const express = require("express");
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getSellerProducts,
} = require("../controllers/product.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const upload = require("../middleware/upload");
const { productValidator } = require("../validators/product.validator");

router.get("/", getAllProducts);
router.get("/seller/my-products", auth, role("seller", "admin"), getSellerProducts);
router.get("/:id", getProductById);
router.post("/", auth, role("seller", "admin"), upload.array("images", 5), productValidator, createProduct);
router.put("/:id", auth, role("seller", "admin"), upload.array("images", 5), updateProduct);
router.delete("/:id", auth, role("seller", "admin"), deleteProduct);

module.exports = router;