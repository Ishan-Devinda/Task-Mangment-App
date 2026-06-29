const ApiError = require("../utils/ApiError");
const MESSAGES = require("../utils/messages");

//404 handler  runs when no route matched the request.

const notFound = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || MESSAGES.SERVER_ERROR;
  let errors = err.errors || [];

  // Translate common Mongoose errors into friendly responses

  // Invalid ObjectId (
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  // Schema validation failed
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = MESSAGES.VALIDATION_ERROR;
    errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
  }

  // Duplicate key (email already exists)
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || "field";
    message = `A record with this ${field} already exists.`;
  }

  if (process.env.NODE_ENV === "development") {
    console.error(" Error:", err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    errors,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

module.exports = { notFound, errorHandler };
