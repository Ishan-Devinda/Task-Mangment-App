const MESSAGES = Object.freeze({
  // ---- Generic ----
  SERVER_ERROR: "Something went wrong. Please try again later.",
  NOT_FOUND: "Resource not found.",
  VALIDATION_ERROR: "Validation failed.",
  UNAUTHORIZED: "You are not authorized to perform this action.",

  // ---- Auth ----
  REGISTER_SUCCESS: "Registration successful.",
  LOGIN_SUCCESS: "Login successful.",
  LOGOUT_SUCCESS: "Logout successful.",
  EMAIL_ALREADY_EXISTS: "An account with this email already exists.",
  INVALID_CREDENTIALS: "Invalid email or password.",
  ACCOUNT_DISABLED: "Your account has been disabled. Contact an administrator.",
  TOKEN_MISSING: "Authentication token is missing.",
  TOKEN_INVALID: "Authentication token is invalid or has expired.",
  PASSWORD_CHANGED: "Password updated successfully.",
  CURRENT_PASSWORD_WRONG: "Your current password is incorrect.",
  MUST_CHANGE_PASSWORD:
    "You must change your default password and email before continuing.",
  PROFILE_FETCHED: "Profile fetched successfully.",
  PROFILE_UPDATED: "Profile updated successfully.",

  // ---- Roles / Users ----
  FORBIDDEN_ROLE: "You do not have the required role to access this resource.",
  USERS_FETCHED: "Users fetched successfully.",
  USER_NOT_FOUND: "User not found.",
  ROLE_UPDATED: "User role updated successfully.",
  CANNOT_CHANGE_OWN_ROLE: "You cannot change your own role.",
  USER_STATUS_UPDATED: "User status updated successfully.",

  // ---- Tasks ----
  TASK_CREATED: "Task created successfully.",
  TASKS_FETCHED: "Tasks fetched successfully.",
  TASK_FETCHED: "Task fetched successfully.",
  TASK_UPDATED: "Task updated successfully.",
  TASK_DELETED: "Task deleted successfully.",
  TASK_NOT_FOUND: "Task not found.",
  TASK_ACCESS_DENIED: "You do not have access to this task.",
  ASSIGNEE_NOT_FOUND: "The user you tried to assign does not exist.",
});

module.exports = MESSAGES;
