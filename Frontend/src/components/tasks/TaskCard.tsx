import { Avatar, Card, Dropdown, Tooltip, Typography } from "antd";
import {
  CalendarOutlined,
  DeleteOutlined,
  EditOutlined,
  MoreOutlined,
} from "@ant-design/icons";
import { PriorityTag } from "./TaskTags";
import type { Task } from "@/types";
import { formatDate, getInitials, isOverdue } from "@/utils/helpers";
import { useAuth } from "@/hooks/useAuth";
import { canDeleteTask, canEditTask } from "@/utils/permissions";

interface TaskCardProps {
  task: Task;
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  dragging?: boolean;
}

const TaskCard = ({
  task,
  onView,
  onEdit,
  onDelete,
  dragging,
}: TaskCardProps) => {
  const { user } = useAuth();
  const overdue = isOverdue(task.dueDate) && task.status !== "Done";

  const menuItems = [
    canEditTask(user, task)
      ? { key: "edit", icon: <EditOutlined />, label: "Edit" }
      : null,
    canDeleteTask(user, task)
      ? {
          key: "delete",
          icon: <DeleteOutlined />,
          label: "Delete",
          danger: true,
        }
      : null,
  ].filter(Boolean) as { key: string; label: string }[];

  return (
    <Card
      size="small"
      hoverable
      onClick={() => onView(task)}
      className={`!mb-3 !rounded-lg border border-slate-200 transition-shadow ${
        dragging ? "shadow-lg ring-2 ring-indigo-300" : ""
      }`}
      styles={{ body: { padding: 12 } }}
    >
      <div className="flex items-start justify-between gap-2">
        <Typography.Text strong className="!text-sm leading-snug">
          {task.title}
        </Typography.Text>

        {menuItems.length > 0 && (
          <Dropdown
            trigger={["click"]}
            menu={{
              items: menuItems,
              onClick: ({ key, domEvent }) => {
                domEvent.stopPropagation();
                if (key === "edit") onEdit(task);
                if (key === "delete") onDelete(task);
              },
            }}
          >
            <MoreOutlined
              className="text-slate-400 hover:text-slate-700"
              onClick={(e) => e.stopPropagation()}
            />
          </Dropdown>
        )}
      </div>

      {task.description && (
        <Typography.Paragraph
          type="secondary"
          ellipsis={{ rows: 2 }}
          className="!mb-2 !mt-1 !text-xs"
        >
          {task.description}
        </Typography.Paragraph>
      )}

      <div className="mt-2 flex items-center justify-between">
        <PriorityTag priority={task.priority} />
        <div className="flex items-center gap-2">
          {task.dueDate && (
            <Tooltip title={`Due ${formatDate(task.dueDate)}`}>
              <span
                className={`flex items-center gap-1 text-xs ${
                  overdue ? "text-red-500" : "text-slate-400"
                }`}
              >
                <CalendarOutlined />
                {formatDate(task.dueDate)}
              </span>
            </Tooltip>
          )}
          <Tooltip title={`Assigned to ${task.assignedTo?.name}`}>
            <Avatar
              size={22}
              style={{ backgroundColor: "#6366f1", fontSize: 11 }}
            >
              {getInitials(task.assignedTo?.name)}
            </Avatar>
          </Tooltip>
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;
