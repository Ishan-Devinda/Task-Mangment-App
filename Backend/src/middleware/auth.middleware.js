const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const ApiError = require("../utils/ApiError");
const MESSAGES = require("../utils/messages");
const asyncHandler = require("../utils/asyncHandler");

// Header format:  Authorization: Bearer <token>

const protect = asyncHandler(async (req, _res, next) => {
  let token;
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith("Bearer ")) {
    token = authHeader.split(" ")[1];
  }

  if (!token) {
    throw new ApiError(401, MESSAGES.TOKEN_MISSING);
  }

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    throw new ApiError(401, MESSAGES.TOKEN_INVALID);
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    throw new ApiError(401, MESSAGES.TOKEN_INVALID);
  }
  if (!user.isActive) {
    throw new ApiError(403, MESSAGES.ACCOUNT_DISABLED);
  }

  req.user = user;
  next();
});

module.exports = { protect };
