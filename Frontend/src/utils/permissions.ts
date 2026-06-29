import { ROLES } from "./constants";
import type { Task, User } from "@/types";

const isAdmin = (user?: User | null) => user?.role === ROLES.ADMIN;

const isCreator = (user: User | null | undefined, task: Task) =>
  !!user && task.createdBy?._id === user._id;

const isAssignee = (user: User | null | undefined, task: Task) =>
  !!user && task.assignedTo?._id === user._id;

// Admin, creator, or assignee may edit a task.
export const canEditTask = (
  user: User | null | undefined,
  task: Task,
): boolean => isAdmin(user) || isCreator(user, task) || isAssignee(user, task);

// Only the creator or an admin may delete a task.
export const canDeleteTask = (
  user: User | null | undefined,
  task: Task,
): boolean => isAdmin(user) || isCreator(user, task);

// Only admins can assign tasks to other people.
export const canAssignToOthers = (user: User | null | undefined): boolean =>
  isAdmin(user);
