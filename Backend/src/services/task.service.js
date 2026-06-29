const Task = require("../models/task.model");
const User = require("../models/user.model");
const ApiError = require("../utils/ApiError");
const MESSAGES = require("../utils/messages");
const { ROLES } = require("../utils/enums");

// Fields to pull in when we populate user references on a task.
const USER_POPULATE = "name email role";

// Build the base access filter for a given user.
// Admin  => no restriction (sees everything)
// User   => only tasks they created OR are assigned to

const buildAccessFilter = (user) => {
  if (user.role === ROLES.ADMIN) return {};
  return { $or: [{ createdBy: user._id }, { assignedTo: user._id }] };
};

/** Create a task. Defaults assignee to the creator when none is given. */
const createTask = async (currentUser, data) => {
  const { title, description, priority, status, dueDate } = data;
  let assignedTo = data.assignedTo || currentUser._id;

  // If assigning to someone else, make sure they exist.
  if (String(assignedTo) !== String(currentUser._id)) {
    const assignee = await User.findById(assignedTo);
    if (!assignee) {
      throw new ApiError(400, MESSAGES.ASSIGNEE_NOT_FOUND);
    }
  }

  const task = await Task.create({
    title,
    description,
    priority,
    status,
    dueDate: dueDate || null,
    createdBy: currentUser._id,
    assignedTo,
  });

  return task.populate([
    { path: "createdBy", select: USER_POPULATE },
    { path: "assignedTo", select: USER_POPULATE },
  ]);
};

const getTasks = async (currentUser, opts = {}) => {
  const {
    search,
    status,
    priority,
    assignedTo,
    page = 1,
    limit = 10,
    sort = "-createdAt",
  } = opts;

  // Start from what this user is allowed to see, then layer on filters.
  const filter = { ...buildAccessFilter(currentUser) };

  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (assignedTo) filter.assignedTo = assignedTo;
  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }

  const skip = (page - 1) * limit;
  const [tasks, total] = await Promise.all([
    Task.find(filter)
      .populate("createdBy", USER_POPULATE)
      .populate("assignedTo", USER_POPULATE)
      .sort(sort)
      .skip(skip)
      .limit(limit),
    Task.countDocuments(filter),
  ]);

  return {
    tasks,
    pagination: { total, page, limit, pages: Math.ceil(total / limit) || 1 },
  };
};

/** Fetch a single task, enforcing access rules. */
const getTaskById = async (currentUser, taskId) => {
  const task = await Task.findById(taskId)
    .populate("createdBy", USER_POPULATE)
    .populate("assignedTo", USER_POPULATE);

  if (!task) {
    throw new ApiError(404, MESSAGES.TASK_NOT_FOUND);
  }
  assertCanAccess(currentUser, task);
  return task;
};

/** Update a task (creator, assignee, or admin only). */
const updateTask = async (currentUser, taskId, data) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new ApiError(404, MESSAGES.TASK_NOT_FOUND);
  }
  assertCanAccess(currentUser, task);

  // Validate a new assignee if it's being changed.
  if (data.assignedTo && String(data.assignedTo) !== String(task.assignedTo)) {
    const assignee = await User.findById(data.assignedTo);
    if (!assignee) {
      throw new ApiError(400, MESSAGES.ASSIGNEE_NOT_FOUND);
    }
  }

  const updatable = [
    "title",
    "description",
    "priority",
    "status",
    "dueDate",
    "assignedTo",
  ];
  for (const key of updatable) {
    if (key in data && data[key] !== undefined) {
      task[key] = data[key];
    }
  }

  await task.save();
  return task.populate([
    { path: "createdBy", select: USER_POPULATE },
    { path: "assignedTo", select: USER_POPULATE },
  ]);
};

/** Delete a task (creator or admin only assignees can't delete). */
const deleteTask = async (currentUser, taskId) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new ApiError(404, MESSAGES.TASK_NOT_FOUND);
  }

  const isOwner = String(task.createdBy) === String(currentUser._id);
  const isAdmin = currentUser.role === ROLES.ADMIN;
  if (!isOwner && !isAdmin) {
    throw new ApiError(403, MESSAGES.TASK_ACCESS_DENIED);
  }

  await task.deleteOne();
  return { id: taskId };
};

function assertCanAccess(currentUser, task) {
  if (currentUser.role === ROLES.ADMIN) return;
  const isCreator =
    String(task.createdBy?._id || task.createdBy) === String(currentUser._id);
  const isAssignee =
    String(task.assignedTo?._id || task.assignedTo) === String(currentUser._id);
  if (!isCreator && !isAssignee) {
    throw new ApiError(403, MESSAGES.TASK_ACCESS_DENIED);
  }
}

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
