//A custom Error that carries an HTTP status code (and optional details).
//Services/controllers `throw new ApiError(404, MESSAGES.TASK_NOT_FOUND)`
//and the central error middleware turns it into a clean JSON response.

class ApiError extends Error {
  constructor(statusCode, message, errors = []) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true; // distinguishes "expected" errors from bugs
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;
