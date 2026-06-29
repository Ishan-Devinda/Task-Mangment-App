const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const ApiError = require("../utils/ApiError");
const MESSAGES = require("../utils/messages");
const { ROLES } = require("../utils/enums");

/** Create a signed JWT for a user id. */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

// Register a new account. Role is ALWAYS forced to "user" here —

const register = async ({ name, email, password }) => {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new ApiError(409, MESSAGES.EMAIL_ALREADY_EXISTS);
  }

  const user = await User.create({
    name,
    email,
    password,
    role: ROLES.USER, // hard-coded: no self-promotion
  });

  const token = generateToken(user._id);
  return { user, token };
};
// Authenticate by email + password. Returns the user + a fresh token.

const login = async ({ email, password }) => {
  // password has select:false, so we must explicitly select it
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    throw new ApiError(401, MESSAGES.INVALID_CREDENTIALS);
  }
  if (!user.isActive) {
    throw new ApiError(403, MESSAGES.ACCOUNT_DISABLED);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, MESSAGES.INVALID_CREDENTIALS);
  }

  const token = generateToken(user._id);
  return { user, token };
};

/** Change the logged-in user's password (clears mustChangePassword). */
const changePassword = async (userId, { currentPassword, newPassword }) => {
  const user = await User.findById(userId).select("+password");
  if (!user) {
    throw new ApiError(404, MESSAGES.USER_NOT_FOUND);
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    throw new ApiError(400, MESSAGES.CURRENT_PASSWORD_WRONG);
  }

  user.password = newPassword; // hashed by the pre-save hook
  user.mustChangePassword = false;
  await user.save();

  return user;
};

/** Update the logged-in user's own profile (name / email). */
const updateProfile = async (userId, { name, email }) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, MESSAGES.USER_NOT_FOUND);
  }

  if (email && email !== user.email) {
    const taken = await User.findOne({ email });
    if (taken) {
      throw new ApiError(409, MESSAGES.EMAIL_ALREADY_EXISTS);
    }
    user.email = email;
  }
  if (name) user.name = name;

  await user.save();
  return user;
};

module.exports = {
  generateToken,
  register,
  login,
  changePassword,
  updateProfile,
};
