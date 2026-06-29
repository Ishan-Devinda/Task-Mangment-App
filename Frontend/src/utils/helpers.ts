import { AxiosError } from "axios";
import dayjs from "dayjs";

export const getErrorMessage = (
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string => {
  if (error instanceof AxiosError) {
    return error.response?.data?.message || error.message || fallback;
  }
  if (error instanceof Error) return error.message;
  return fallback;
};

export const formatDate = (date?: string | null): string =>
  date ? dayjs(date).format("DD MMM YYYY") : "—";

/** True if a due date is in the past (and the task isn't done). */
export const isOverdue = (dueDate?: string | null): boolean =>
  !!dueDate && dayjs(dueDate).isBefore(dayjs(), "day");

// Initials for an avatar, ishan -> "is".
export const getInitials = (name = ""): string =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
