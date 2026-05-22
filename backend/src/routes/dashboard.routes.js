const express = require("express");
const router = express.Router();
const { getAdminDashboard, getSellerDashboard } = require("../controllers/dashboard.controller");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

router.get("/admin", auth, role("admin"), getAdminDashboard);
router.get("/seller", auth, role("seller", "admin"), getSellerDashboard);

module.exports = router;