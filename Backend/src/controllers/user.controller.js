const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/ApiResponse");
const MESSAGES = require("../utils/messages");
const userService = require("../services/user.service");

const getAllUsers = asyncHandler(async (req, res) => {
  const { search, role, page, limit } = req.query;
  const result = await userService.getAllUsers({
    search,
    role,
    page: Number(page) || 1,
    limit: Number(limit) || 20,
  });
  return sendResponse(res, 200, MESSAGES.USERS_FETCHED, result);
});

const updateUserRole = asyncHandler(async (req, res) => {
  const user = await userService.updateUserRole(
    req.user._id,
    req.params.id,
    req.body.role
  );
  return sendResponse(res, 200, MESSAGES.ROLE_UPDATED, { user });
});

const updateUserStatus = asyncHandler(async (req, res) => {
  const user = await userService.updateUserStatus(
    req.user._id,
    req.params.id,
    req.body.isActive
  );
  return sendResponse(res, 200, MESSAGES.USER_STATUS_UPDATED, { user });
});

module.exports = { getAllUsers, updateUserRole, updateUserStatus };
