import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { message } from "antd";
import {
  createTaskApi,
  deleteTaskApi,
  getTaskByIdApi,
  getTasksApi,
  updateTaskApi,
} from "@/services/taskApi";
import { queryKeys } from "./queryKeys";
import type { TaskFilters, TaskFormValues } from "@/types";
import { getErrorMessage } from "@/utils/helpers";

const KANBAN_LIMIT = 200; // tasks are grouped client-side into columns
const LIST_PAGE_SIZE = 12; // page size for the infinite list view

export const useKanbanTasks = (filters: TaskFilters) =>
  useQuery({
    queryKey: queryKeys.tasks.list({ ...filters, sort: "kanban" }),
    queryFn: async () => {
      const res = await getTasksApi({
        ...filters,
        page: 1,
        limit: KANBAN_LIMIT,
      });
      return res.data.data.tasks;
    },
  });

// Infinite-scroll fetch for the List view. Each scroll loads the next page;
//getNextPageParam returns undefined once the last page is reached.

export const useInfiniteTasks = (filters: TaskFilters) =>
  useInfiniteQuery({
    queryKey: queryKeys.tasks.infinite(filters),
    queryFn: async ({ pageParam }) => {
      const res = await getTasksApi({
        ...filters,
        page: pageParam,
        limit: LIST_PAGE_SIZE,
      });
      return res.data.data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, pages } = lastPage.pagination;
      return page < pages ? page + 1 : undefined;
    },
  });

export const useTask = (id: string | null) =>
  useQuery({
    queryKey: queryKeys.tasks.detail(id ?? ""),
    queryFn: async () => {
      const res = await getTaskByIdApi(id as string);
      return res.data.data.task;
    },
    enabled: Boolean(id),
  });

// Invalidate every task query so all views refetch after a change.
const useInvalidateTasks = () => {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: queryKeys.tasks.all });
};

export const useCreateTask = () => {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: (values: TaskFormValues) => createTaskApi(values),
    onSuccess: () => {
      message.success("Task created");
      invalidate();
    },
    onError: (error) => message.error(getErrorMessage(error)),
  });
};

export const useUpdateTask = () => {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: ({
      id,
      values,
    }: {
      id: string;
      values: Partial<TaskFormValues>;
    }) => updateTaskApi(id, values),
    onSuccess: () => {
      message.success("Task updated");
      invalidate();
    },
    onError: (error) => message.error(getErrorMessage(error)),
  });
};

export const useDeleteTask = () => {
  const invalidate = useInvalidateTasks();
  return useMutation({
    mutationFn: (id: string) => deleteTaskApi(id),
    onSuccess: () => {
      message.success("Task deleted");
      invalidate();
    },
    onError: (error) => message.error(getErrorMessage(error)),
  });
};
