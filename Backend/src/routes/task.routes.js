const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/task.controller");
const { protect } = require("../middleware/auth.middleware");
const { validate } = require("../middleware/validate.middleware");
const {
  createTaskRules,
  updateTaskRules,
  taskIdRules,
  listTaskRules,
} = require("../validators/task.validator");

// All task routes require authentication.
router.use(protect);

router
  .route("/")
  .post(createTaskRules, validate, createTask)
  .get(listTaskRules, validate, getTasks);

router
  .route("/:id")
  .get(taskIdRules, validate, getTaskById)
  .patch(updateTaskRules, validate, updateTask)
  .delete(taskIdRules, validate, deleteTask);

module.exports = router;
