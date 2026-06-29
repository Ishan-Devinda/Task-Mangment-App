import { ROLES, TASK_PRIORITY, TASK_STATUS } from "@/utils/constants";

export type Role = (typeof ROLES)[keyof typeof ROLES];
export type TaskStatus = (typeof TASK_STATUS)[keyof typeof TASK_STATUS];
export type TaskPriority = (typeof TASK_PRIORITY)[keyof typeof TASK_PRIORITY];

// A user as returned by the backend (password is never sent).
export interface User {
  _id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  mustChangePassword: boolean;
  createdAt: string;
  updatedAt: string;
}

// A task. createdBy/assignedTo are populated user objects from the API.
export interface Task {
  _id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string | null;
  createdBy: Pick<User, "_id" | "name" | "email" | "role">;
  assignedTo: Pick<User, "_id" | "name" | "email" | "role">;
  createdAt: string;
  updatedAt: string;
}

// Standard success envelope from the backend.
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface Pagination {
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface PaginatedTasks {
  tasks: Task[];
  pagination: Pagination;
}

export interface PaginatedUsers {
  users: User[];
  pagination: Pagination;
}

export interface AuthPayload {
  user: User;
  token: string;
}

// Request payload shapes

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface UpdateProfileRequest {
  name?: string;
  email?: string;
}

export interface TaskFormValues {
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate?: string | null;
  assignedTo?: string;
}

export interface TaskFilters {
  search?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  assignedTo?: string;
  sort?: string;
}
