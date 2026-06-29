const User = require("../models/user.model");
const ApiError = require("../utils/ApiError");
const MESSAGES = require("../utils/messages");

const getAllUsers = async ({ search, role, page = 1, limit = 20 }) => {
  const filter = {};
  if (role) filter.role = role;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  const skip = (page - 1) * limit;
  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);

  return {
    users,
    pagination: { total, page, limit, pages: Math.ceil(total / limit) || 1 },
  };
};

const updateUserRole = async (adminId, targetUserId, newRole) => {
  if (String(adminId) === String(targetUserId)) {
    throw new ApiError(400, MESSAGES.CANNOT_CHANGE_OWN_ROLE);
  }

  const user = await User.findById(targetUserId);
  if (!user) {
    throw new ApiError(404, MESSAGES.USER_NOT_FOUND);
  }

  user.role = newRole;
  await user.save();
  return user;
};

/** Admin: enable/disable a user account (soft alternative to delete). */
const updateUserStatus = async (adminId, targetUserId, isActive) => {
  if (String(adminId) === String(targetUserId)) {
    throw new ApiError(400, MESSAGES.UNAUTHORIZED);
  }

  const user = await User.findById(targetUserId);
  if (!user) {
    throw new ApiError(404, MESSAGES.USER_NOT_FOUND);
  }

  user.isActive = isActive;
  await user.save();
  return user;
};

module.exports = { getAllUsers, updateUserRole, updateUserStatus };
