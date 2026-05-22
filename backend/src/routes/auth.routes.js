const express = require("express");
const router = express.Router();
const { register, login, getMe } = require("../controllers/auth.controller");
const { registerValidator, loginValidator } = require("../validators/auth.validator");
const auth = require("../middleware/auth");

router.post("/register", registerValidator, register);
router.post("/login", loginValidator, login);
router.get("/me", auth, getMe);

module.exports = router;