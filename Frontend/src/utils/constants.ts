export const ROLES = {
  ADMIN: "admin",
  USER: "user",
} as const;

export const TASK_STATUS = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  TESTING: "Testing",
  DONE: "Done",
} as const;

export const TASK_PRIORITY = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
} as const;

export const STATUS_COLUMNS = [
  TASK_STATUS.OPEN,
  TASK_STATUS.IN_PROGRESS,
  TASK_STATUS.TESTING,
  TASK_STATUS.DONE,
] as const;

export const PRIORITY_OPTIONS = [
  TASK_PRIORITY.LOW,
  TASK_PRIORITY.MEDIUM,
  TASK_PRIORITY.HIGH,
];

export const STATUS_OPTIONS = [
  TASK_STATUS.OPEN,
  TASK_STATUS.IN_PROGRESS,
  TASK_STATUS.TESTING,
  TASK_STATUS.DONE,
];

// Visual config (antd Tag colors + accent) per status & priority.
export const STATUS_META: Record<string, { color: string; accent: string }> = {
  [TASK_STATUS.OPEN]: { color: "default", accent: "#94a3b8" },
  [TASK_STATUS.IN_PROGRESS]: { color: "processing", accent: "#3b82f6" },
  [TASK_STATUS.TESTING]: { color: "warning", accent: "#f59e0b" },
  [TASK_STATUS.DONE]: { color: "success", accent: "#22c55e" },
};

export const PRIORITY_META: Record<string, { color: string }> = {
  [TASK_PRIORITY.LOW]: { color: "blue" },
  [TASK_PRIORITY.MEDIUM]: { color: "gold" },
  [TASK_PRIORITY.HIGH]: { color: "red" },
};

// localStorage keys (kept in one place to avoid typos).
export const STORAGE_KEYS = {
  TOKEN: "token",
  USER: "data",
  USER_ID: "userId",
} as const;
