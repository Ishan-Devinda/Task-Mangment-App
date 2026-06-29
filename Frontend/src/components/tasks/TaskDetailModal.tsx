import {
  Avatar,
  Descriptions,
  Dropdown,
  Modal,
  Select,
  Spin,
  Typography,
} from "antd";
import { DeleteOutlined, EditOutlined, MoreOutlined } from "@ant-design/icons";
import { PriorityTag } from "./TaskTags";
import { STATUS_OPTIONS } from "@/utils/constants";
import { useTask, useUpdateTask } from "@/hooks/useTasks";
import { useAuth } from "@/hooks/useAuth";
import { canDeleteTask, canEditTask } from "@/utils/permissions";
import { formatDate, getInitials } from "@/utils/helpers";
import type { Task, TaskStatus } from "@/types";

interface TaskDetailModalProps {
  open: boolean;
  taskId: string | null;
  onClose: () => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

const PersonChip = ({ name, email }: { name?: string; email?: string }) => (
  <div className="flex items-center gap-2">
    <Avatar size={24} style={{ backgroundColor: "#6366f1", fontSize: 11 }}>
      {getInitials(name)}
    </Avatar>
    <div className="leading-tight">
      <div className="text-sm">{name}</div>
      {email && <div className="text-xs text-slate-400">{email}</div>}
    </div>
  </div>
);

const TaskDetailModal = ({
  open,
  taskId,
  onClose,
  onEdit,
  onDelete,
}: TaskDetailModalProps) => {
  const { user } = useAuth();
  const { data: task, isLoading } = useTask(open ? taskId : null);
  const updateTask = useUpdateTask();

  const editable = task ? canEditTask(user, task) : false;

  const menuItems = task
    ? ([
        editable
          ? { key: "edit", icon: <EditOutlined />, label: "Edit task" }
          : null,
        canDeleteTask(user, task)
          ? {
              key: "delete",
              icon: <DeleteOutlined />,
              label: "Delete task",
              danger: true,
            }
          : null,
      ].filter(Boolean) as { key: string; label: string }[])
    : [];

  const handleStatusChange = (status: TaskStatus) => {
    if (!task) return;
    updateTask.mutate({ id: task._id, values: { status } });
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={1000}
      centered
      destroyOnClose
      styles={{ body: { maxHeight: "calc(100vh - 100px)", overflowY: "auto" } }}
      title={
        <div className="flex items-center justify-between pr-6">
          <span>Task details</span>
          {menuItems.length > 0 && (
            <Dropdown
              trigger={["click"]}
              menu={{
                items: menuItems,
                onClick: ({ key }) => {
                  if (!task) return;
                  if (key === "edit") onEdit(task);
                  if (key === "delete") onDelete(task);
                },
              }}
            >
              <MoreOutlined className="cursor-pointer text-lg text-slate-500" />
            </Dropdown>
          )}
        </div>
      }
    >
      {isLoading || !task ? (
        <div className="flex h-48 items-center justify-center">
          <Spin />
        </div>
      ) : (
        <div className="mt-2 flex flex-col gap-6 lg:flex-row">
          {/* Left: title, status, description */}
          <div className="lg:flex-[2]">
            <Typography.Title level={4} className="!mb-3">
              {task.title}
            </Typography.Title>

            <div className="mb-4 flex items-center gap-3">
              <span className="text-sm text-slate-500">Status:</span>
              <Select<TaskStatus>
                value={task.status}
                onChange={handleStatusChange}
                disabled={!editable || updateTask.isPending}
                style={{ width: 160 }}
                options={STATUS_OPTIONS.map((s) => ({ label: s, value: s }))}
              />
            </div>

            <div className="mb-1 text-sm font-medium text-slate-500">
              Description
            </div>
            <Typography.Paragraph className="!mb-0 whitespace-pre-wrap !text-black">
              {task.description || "No description provided."}
            </Typography.Paragraph>
          </div>

          {/* Right: meta details */}
          <div className="rounded-xl border border-solid border-slate-200 p-4 lg:w-72 lg:flex-shrink-0">
            <Descriptions
              column={1}
              size="small"
              labelStyle={{ width: 110, color: "#64748b" }}
            >
              <Descriptions.Item label="Priority">
                <PriorityTag priority={task.priority} />
              </Descriptions.Item>
              <Descriptions.Item label="Due date">
                {formatDate(task.dueDate)}
              </Descriptions.Item>
              <Descriptions.Item label="Assigned to">
                <PersonChip
                  name={task.assignedTo?.name}
                  email={task.assignedTo?.email}
                />
              </Descriptions.Item>
              <Descriptions.Item label="Created by">
                <PersonChip
                  name={task.createdBy?.name}
                  email={task.createdBy?.email}
                />
              </Descriptions.Item>
              <Descriptions.Item label="Created">
                {formatDate(task.createdAt)}
              </Descriptions.Item>
            </Descriptions>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default TaskDetailModal;
