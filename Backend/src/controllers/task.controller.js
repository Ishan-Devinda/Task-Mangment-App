const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/ApiResponse");
const MESSAGES = require("../utils/messages");
const taskService = require("../services/task.service");

const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.user, req.body);
  return sendResponse(res, 201, MESSAGES.TASK_CREATED, { task });
});

const getTasks = asyncHandler(async (req, res) => {
  const { search, status, priority, assignedTo, page, limit, sort } = req.query;
  const result = await taskService.getTasks(req.user, {
    search,
    status,
    priority,
    assignedTo,
    page: Number(page) || 1,
    limit: Number(limit) || 10,
    sort,
  });
  return sendResponse(res, 200, MESSAGES.TASKS_FETCHED, result);
});

const getTaskById = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.user, req.params.id);
  return sendResponse(res, 200, MESSAGES.TASK_FETCHED, { task });
});

const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.user, req.params.id, req.body);
  return sendResponse(res, 200, MESSAGES.TASK_UPDATED, { task });
});

const deleteTask = asyncHandler(async (req, res) => {
  const result = await taskService.deleteTask(req.user, req.params.id);
  return sendResponse(res, 200, MESSAGES.TASK_DELETED, result);
});

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };
