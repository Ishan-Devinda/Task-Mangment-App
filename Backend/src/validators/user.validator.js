const { body, param } = require("express-validator");
const { ROLE_VALUES } = require("../utils/enums");

const updateRoleRules = [
  param("id").isMongoId().withMessage("Invalid user id"),
  body("role")
    .notEmpty().withMessage("Role is required")
    .isIn(ROLE_VALUES)
    .withMessage(`Role must be one of: ${ROLE_VALUES.join(", ")}`),
];

const updateStatusRules = [
  param("id").isMongoId().withMessage("Invalid user id"),
  body("isActive")
    .notEmpty().withMessage("isActive is required")
    .isBoolean().withMessage("isActive must be true or false")
    .toBoolean(),
];

module.exports = { updateRoleRules, updateStatusRules };
