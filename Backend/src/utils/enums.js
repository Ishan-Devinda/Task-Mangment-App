const ROLES = Object.freeze({
  ADMIN: "admin",
  USER: "user",
});

const TASK_STATUS = Object.freeze({
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  TESTING: "Testing",
  DONE: "Done",
});

const TASK_PRIORITY = Object.freeze({
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
});

module.exports = {
  ROLES,
  TASK_STATUS,
  TASK_PRIORITY,
  // Convenience arrays for Mongoose `enum` validators and request validation
  ROLE_VALUES: Object.values(ROLES),
  TASK_STATUS_VALUES: Object.values(TASK_STATUS),
  TASK_PRIORITY_VALUES: Object.values(TASK_PRIORITY),
};
