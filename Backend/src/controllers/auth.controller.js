const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/ApiResponse");
const MESSAGES = require("../utils/messages");
const authService = require("../services/auth.service");

const register = asyncHandler(async (req, res) => {
  const { user, token } = await authService.register(req.body);
  return sendResponse(res, 201, MESSAGES.REGISTER_SUCCESS, { user, token });
});

const login = asyncHandler(async (req, res) => {
  const { user, token } = await authService.login(req.body);
  return sendResponse(res, 200, MESSAGES.LOGIN_SUCCESS, { user, token });
});

const getMe = asyncHandler(async (req, res) => {
  // req.user is set by the `protect` middleware
  return sendResponse(res, 200, MESSAGES.PROFILE_FETCHED, { user: req.user });
});

const changePassword = asyncHandler(async (req, res) => {
  const user = await authService.changePassword(req.user._id, req.body);
  return sendResponse(res, 200, MESSAGES.PASSWORD_CHANGED, { user });
});

const updateProfile = asyncHandler(async (req, res) => {
  const user = await authService.updateProfile(req.user._id, req.body);
  return sendResponse(res, 200, MESSAGES.PROFILE_UPDATED, { user });
});

module.exports = { register, login, getMe, changePassword, updateProfile };
