import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import {
  getUsersApi,
  updateUserRoleApi,
  updateUserStatusApi,
  type ListUsersParams,
} from "@/services/userApi";
import { queryKeys } from "./queryKeys";
import type { Role } from "@/types";
import { getErrorMessage } from "@/utils/helpers";

export const useUsers = (params: ListUsersParams) =>
  useQuery({
    queryKey: queryKeys.users.list(params),
    queryFn: async () => {
      const res = await getUsersApi(params);
      return res.data.data;
    },
  });

// Lightweight list of users for the "Assign to" dropdown (admin only).

export const useAssignableUsers = (enabled: boolean) =>
  useQuery({
    queryKey: queryKeys.users.assignable,
    queryFn: async () => {
      const res = await getUsersApi({ page: 1, limit: 200 });
      return res.data.data.users;
    },
    enabled,
  });

export const useUpdateUserRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, role }: { id: string; role: Role }) =>
      updateUserRoleApi(id, role),
    onSuccess: () => {
      message.success("Role updated");
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
    },
    onError: (error) => message.error(getErrorMessage(error)),
  });
};

export const useUpdateUserStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      updateUserStatusApi(id, isActive),
    onSuccess: () => {
      message.success("User status updated");
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
    },
    onError: (error) => message.error(getErrorMessage(error)),
  });
};
