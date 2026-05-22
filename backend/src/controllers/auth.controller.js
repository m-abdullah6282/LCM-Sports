const bcrypt = require("bcryptjs");
const { validationResult } = require("express-validator");
const { AppDataSource } = require("../config/data-source");
const { generateToken } = require("../utils/jwt");
const sendResponse = require("../utils/response");

const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, email, password, role } = req.body;
    const userRepo = AppDataSource.getRepository("User");

    const existing = await userRepo.findOne({ where: { email } });
    if (existing) {
      return sendResponse(res, 400, false, "Email already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = userRepo.create({
      name,
      email,
      password: hashedPassword,
      role: role || "customer",
    });

    await userRepo.save(user);

    const token = generateToken({ id: user.id, role: user.role });
    const { password: _, ...userData } = user;

    sendResponse(res, 201, true, "Registered successfully", { user: userData, token });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { email, password } = req.body;
    const userRepo = AppDataSource.getRepository("User");

    const user = await userRepo.findOne({ where: { email } });
    if (!user) {
      return sendResponse(res, 401, false, "Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return sendResponse(res, 401, false, "Invalid credentials");
    }

    if (!user.isActive) {
      return sendResponse(res, 403, false, "Account is deactivated");
    }

    const token = generateToken({ id: user.id, role: user.role });
    const { password: _, ...userData } = user;

    sendResponse(res, 200, true, "Login successful", { user: userData, token });
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res, next) => {
  try {
    const { password: _, ...userData } = req.user;
    sendResponse(res, 200, true, "Profile fetched", userData);
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login, getMe };