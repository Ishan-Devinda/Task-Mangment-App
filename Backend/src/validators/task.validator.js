const { body, param, query } = require("express-validator");
const {
  TASK_STATUS_VALUES,
  TASK_PRIORITY_VALUES,
} = require("../utils/enums");

const createTaskRules = [
  body("title")
    .trim()
    .notEmpty().withMessage("Title is required")
    .isLength({ min: 2, max: 120 }).withMessage("Title must be 2-120 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 2000 }).withMessage("Description is too long (max 2000)"),
  body("priority")
    .optional()
    .isIn(TASK_PRIORITY_VALUES)
    .withMessage(`Priority must be one of: ${TASK_PRIORITY_VALUES.join(", ")}`),
  body("status")
    .optional()
    .isIn(TASK_STATUS_VALUES)
    .withMessage(`Status must be one of: ${TASK_STATUS_VALUES.join(", ")}`),
  body("dueDate")
    .optional({ nullable: true })
    .isISO8601().withMessage("dueDate must be a valid date"),
  body("assignedTo")
    .optional()
    .isMongoId().withMessage("assignedTo must be a valid user id"),
];

const updateTaskRules = [
  param("id").isMongoId().withMessage("Invalid task id"),
  body("title")
    .optional()
    .trim()
    .isLength({ min: 2, max: 120 }).withMessage("Title must be 2-120 characters"),
  body("description")
    .optional()
    .trim()
    .isLength({ max: 2000 }).withMessage("Description is too long (max 2000)"),
  body("priority")
    .optional()
    .isIn(TASK_PRIORITY_VALUES)
    .withMessage(`Priority must be one of: ${TASK_PRIORITY_VALUES.join(", ")}`),
  body("status")
    .optional()
    .isIn(TASK_STATUS_VALUES)
    .withMessage(`Status must be one of: ${TASK_STATUS_VALUES.join(", ")}`),
  body("dueDate")
    .optional({ nullable: true })
    .isISO8601().withMessage("dueDate must be a valid date"),
  body("assignedTo")
    .optional()
    .isMongoId().withMessage("assignedTo must be a valid user id"),
];

const taskIdRules = [param("id").isMongoId().withMessage("Invalid task id")];

const listTaskRules = [
  query("status").optional().isIn(TASK_STATUS_VALUES),
  query("priority").optional().isIn(TASK_PRIORITY_VALUES),
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 200 }).toInt(),
];

module.exports = {
  createTaskRules,
  updateTaskRules,
  taskIdRules,
  listTaskRules,
};
