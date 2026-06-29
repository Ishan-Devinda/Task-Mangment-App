export const API_ENDPOINTS = {
  // Auth
  REGISTER: "/auth/register",
  LOGIN: "/auth/login",
  ME: "/auth/me",
  UPDATE_PROFILE: "/auth/profile",
  CHANGE_PASSWORD: "/auth/change-password",

  // Users (admin)
  USERS: "/users",
  USER_ROLE: (id: string) => `/users/${id}/role`,
  USER_STATUS: (id: string) => `/users/${id}/status`,

  // Tasks
  TASKS: "/tasks",
  TASK_BY_ID: (id: string) => `/tasks/${id}`,
} as const;
