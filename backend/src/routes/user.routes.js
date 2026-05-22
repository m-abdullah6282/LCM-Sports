const express = require("express");
const router = express.Router();
const { getAllUsers, getUserById, updateProfile, toggleUserStatus } = require("../controllers/user.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const upload = require("../middleware/upload");

router.get("/", auth, role("admin"), getAllUsers);
router.get("/:id", auth, role("admin"), getUserById);
router.put("/profile", auth, upload.single("avatar"), updateProfile);
router.patch("/:id/toggle", auth, role("admin"), toggleUserStatus);

module.exports = router;