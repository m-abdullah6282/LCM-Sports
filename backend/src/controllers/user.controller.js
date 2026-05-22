const bcrypt = require("bcryptjs");
const { AppDataSource } = require("../config/data-source");
const sendResponse = require("../utils/response");

const getAllUsers = async (req, res, next) => {
  try {
    const userRepo = AppDataSource.getRepository("User");
    const users = await userRepo.find({ select: ["id", "name", "email", "role", "isActive", "createdAt"] });
    sendResponse(res, 200, true, "Users fetched", users);
  } catch (err) {
    next(err);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const userRepo = AppDataSource.getRepository("User");
    const user = await userRepo.findOne({
      where: { id: req.params.id },
      select: ["id", "name", "email", "role", "isActive", "createdAt"],
    });
    if (!user) return sendResponse(res, 404, false, "User not found");
    sendResponse(res, 200, true, "User fetched", user);
  } catch (err) {
    next(err);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const userRepo = AppDataSource.getRepository("User");
    const user = await userRepo.findOne({ where: { id: req.user.id } });
    if (!user) return sendResponse(res, 404, false, "User not found");

    const { name, password } = req.body;
    if (name) user.name = name;
    if (password) user.password = await bcrypt.hash(password, 10);
    if (req.file) user.avatar = req.file.filename;

    await userRepo.save(user);
    const { password: _, ...userData } = user;
    sendResponse(res, 200, true, "Profile updated", userData);
  } catch (err) {
    next(err);
  }
};

const toggleUserStatus = async (req, res, next) => {
  try {
    const userRepo = AppDataSource.getRepository("User");
    const user = await userRepo.findOne({ where: { id: req.params.id } });
    if (!user) return sendResponse(res, 404, false, "User not found");

    user.isActive = !user.isActive;
    await userRepo.save(user);
    sendResponse(res, 200, true, `User ${user.isActive ? "activated" : "deactivated"}`, { isActive: user.isActive });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllUsers, getUserById, updateProfile, toggleUserStatus };