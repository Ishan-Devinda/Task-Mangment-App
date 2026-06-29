import axiosInstance from "@/api/axiosInstance";
import { API_ENDPOINTS } from "@/api/endpoints";
import type {
  ApiResponse,
  AuthPayload,
  ChangePasswordRequest,
  LoginRequest,
  RegisterRequest,
  UpdateProfileRequest,
  User,
} from "@/types";

export const registerApi = async (data: RegisterRequest) =>
  await axiosInstance.post<ApiResponse<AuthPayload>>(API_ENDPOINTS.REGISTER, data);

export const loginApi = async (data: LoginRequest) =>
  await axiosInstance.post<ApiResponse<AuthPayload>>(API_ENDPOINTS.LOGIN, data);

export const getMeApi = async () =>
  await axiosInstance.get<ApiResponse<{ user: User }>>(API_ENDPOINTS.ME);

export const updateProfileApi = async (data: UpdateProfileRequest) =>
  await axiosInstance.patch<ApiResponse<{ user: User }>>(
    API_ENDPOINTS.UPDATE_PROFILE,
    data
  );

export const changePasswordApi = async (data: ChangePasswordRequest) =>
  await axiosInstance.patch<ApiResponse<{ user: User }>>(
    API_ENDPOINTS.CHANGE_PASSWORD,
    data
  );
