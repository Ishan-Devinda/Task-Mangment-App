const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getMe,
  changePassword,
  updateProfile,
} = require("../controllers/auth.controller");
const { protect } = require("../middleware/auth.middleware");
const { validate } = require("../middleware/validate.middleware");
const {
  registerRules,
  loginRules,
  changePasswordRules,
  updateProfileRules,
} = require("../validators/auth.validator");

// Public
router.post("/register", registerRules, validate, register);
router.post("/login", loginRules, validate, login);

// Protected (any logged-in user)
router.get("/me", protect, getMe);
router.patch("/change-password", protect, changePasswordRules, validate, changePassword);
router.patch("/profile", protect, updateProfileRules, validate, updateProfile);

module.exports = router;
