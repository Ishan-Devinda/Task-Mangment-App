const mongoose = require("mongoose");
const {
  TASK_STATUS,
  TASK_PRIORITY,
  TASK_STATUS_VALUES,
  TASK_PRIORITY_VALUES,
} = require("../utils/enums");

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: 2,
      maxlength: 120,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: "",
    },
    priority: {
      type: String,
      enum: TASK_PRIORITY_VALUES,
      default: TASK_PRIORITY.MEDIUM,
    },
    status: {
      type: String,
      enum: TASK_STATUS_VALUES,
      default: TASK_STATUS.OPEN,
    },
    dueDate: {
      type: Date,
      default: null,
    },
    // Who created the task (set from the logged-in user).
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Who is responsible for the task. Defaults to the creator if not provided.
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

// Indexes that speed up the most common queries (access filtering + search).
taskSchema.index({ createdBy: 1 });
taskSchema.index({ assignedTo: 1 });
taskSchema.index({ status: 1, priority: 1 });

module.exports = mongoose.model("Task", taskSchema);
