const ApiError = require("../utils/ApiError");
const MESSAGES = require("../utils/messages");

// Role-based access guard. Use AFTER `protect`.

const authorize = (...allowedRoles) => {
  return (req, _res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(new ApiError(403, MESSAGES.FORBIDDEN_ROLE));
    }
    next();
  };
};

module.exports = { authorize };
