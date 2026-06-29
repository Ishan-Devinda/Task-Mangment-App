import { Tag } from "antd";
import { PRIORITY_META, STATUS_META } from "@/utils/constants";
import type { TaskPriority, TaskStatus } from "@/types";

export const StatusTag = ({ status }: { status: TaskStatus }) => (
  <Tag color={STATUS_META[status]?.color} className="!m-0">
    {status}
  </Tag>
);

export const PriorityTag = ({ priority }: { priority: TaskPriority }) => (
  <Tag color={PRIORITY_META[priority]?.color} className="!m-0">
    {priority}
  </Tag>
);
