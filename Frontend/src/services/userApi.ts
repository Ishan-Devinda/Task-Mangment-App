import axiosInstance from "@/api/axiosInstance";
import { API_ENDPOINTS } from "@/api/endpoints";
import type { ApiResponse, PaginatedUsers, Role, User } from "@/types";

export interface ListUsersParams {
  search?: string;
  role?: Role;
  page?: number;
  limit?: number;
}

export const getUsersApi = async (params: ListUsersParams = {}) =>
  await axiosInstance.get<ApiResponse<PaginatedUsers>>(API_ENDPOINTS.USERS, {
    params,
  });

export const updateUserRoleApi = async (id: string, role: Role) =>
  await axiosInstance.patch<ApiResponse<{ user: User }>>(
    API_ENDPOINTS.USER_ROLE(id),
    { role }
  );

export const updateUserStatusApi = async (id: string, isActive: boolean) =>
  await axiosInstance.patch<ApiResponse<{ user: User }>>(
    API_ENDPOINTS.USER_STATUS(id),
    { isActive }
  );
