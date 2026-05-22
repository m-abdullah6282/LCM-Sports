const express = require("express");
const router = express.Router();
const {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const upload = require("../middleware/upload");

router.get("/", getAllCategories);
router.get("/:id", getCategoryById);
router.post("/", auth, role("admin"), upload.single("image"), createCategory);
router.put("/:id", auth, role("admin"), upload.single("image"), updateCategory);
router.delete("/:id", auth, role("admin"), deleteCategory);

module.exports = router;