const { validationResult } = require("express-validator");
const ApiError = require("../utils/ApiError");
const MESSAGES = require("../utils/messages");

// Runs after a set of express-validator rules. If any rule failed, it

const validate = (req, _res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  const errors = result.array().map((e) => ({
    field: e.path,
    message: e.msg,
  }));

  next(new ApiError(400, MESSAGES.VALIDATION_ERROR, errors));
};

module.exports = { validate };
