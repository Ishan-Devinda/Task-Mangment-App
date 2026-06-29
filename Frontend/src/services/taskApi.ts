import axiosInstance from "@/api/axiosInstance";
import { API_ENDPOINTS } from "@/api/endpoints";
import type {
  ApiResponse,
  PaginatedTasks,
  Task,
  TaskFormValues,
} from "@/types";

export interface ListTasksParams {
  search?: string;
  status?: string;
  priority?: string;
  assignedTo?: string;
  page?: number;
  limit?: number;
  sort?: string;
}

export const getTasksApi = async (params: ListTasksParams = {}) =>
  await axiosInstance.get<ApiResponse<PaginatedTasks>>(API_ENDPOINTS.TASKS, {
    params,
  });

export const getTaskByIdApi = async (id: string) =>
  await axiosInstance.get<ApiResponse<{ task: Task }>>(
    API_ENDPOINTS.TASK_BY_ID(id)
  );

export const createTaskApi = async (data: TaskFormValues) =>
  await axiosInstance.post<ApiResponse<{ task: Task }>>(
    API_ENDPOINTS.TASKS,
    data
  );

export const updateTaskApi = async (id: string, data: Partial<TaskFormValues>) =>
  await axiosInstance.patch<ApiResponse<{ task: Task }>>(
    API_ENDPOINTS.TASK_BY_ID(id),
    data
  );

export const deleteTaskApi = async (id: string) =>
  await axiosInstance.delete<ApiResponse<{ id: string }>>(
    API_ENDPOINTS.TASK_BY_ID(id)
  );
