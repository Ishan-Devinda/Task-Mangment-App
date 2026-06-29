import type { TaskFilters } from "@/types";
import type { ListUsersParams } from "@/services/userApi";

export const queryKeys = {
  tasks: {
    all: ["tasks"] as const,
    list: (filters: TaskFilters) => ["tasks", "list", filters] as const,
    infinite: (filters: TaskFilters) => ["tasks", "infinite", filters] as const,
    detail: (id: string) => ["tasks", "detail", id] as const,
  },
  users: {
    all: ["users"] as const,
    list: (params: ListUsersParams) => ["users", "list", params] as const,
    assignable: ["users", "assignable"] as const,
  },
};
