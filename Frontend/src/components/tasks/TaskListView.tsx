import { useEffect, useMemo, useRef } from "react";
import { Avatar, Dropdown, Empty, Spin, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { DeleteOutlined, EditOutlined, MoreOutlined } from "@ant-design/icons";
import { PriorityTag, StatusTag } from "./TaskTags";
import { useInfiniteTasks } from "@/hooks/useTasks";
import { useAuth } from "@/hooks/useAuth";
import { canDeleteTask, canEditTask } from "@/utils/permissions";
import { formatDate, getInitials, isOverdue } from "@/utils/helpers";
import type { Task, TaskFilters } from "@/types";

interface TaskListViewProps {
  filters: TaskFilters;
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

const TaskListView = ({
  filters,
  onView,
  onEdit,
  onDelete,
}: TaskListViewProps) => {
  const { user } = useAuth();
  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteTasks(filters);

  const tasks = useMemo(
    () => data?.pages.flatMap((page) => page.tasks) ?? [],
    [data],
  );
  const total = data?.pages[0]?.pagination.total ?? 0;

  // Auto-load next page when the sentinel scrolls into view.
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const rowMenu = (task: Task) => {
    const items = [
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
    return items;
  };

  const columns: ColumnsType<Task> = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (_, task) => (
        <div className="min-w-0">
          <div className="truncate font-medium text-slate-800">
            {task.title}
          </div>
          {task.description && (
            <div className="line-clamp-2 text-xs text-slate-400">
              {task.description}
            </div>
          )}
        </div>
      ),
    },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      width: 110,
      render: (_, task) => <PriorityTag priority={task.priority} />,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 130,
      render: (_, task) => <StatusTag status={task.status} />,
    },
    {
      title: "Assignee",
      key: "assignedTo",
      width: 160,
      render: (_, task) => (
        <div className="flex items-center gap-2">
          <Avatar
            size={24}
            style={{ backgroundColor: "#6366f1", fontSize: 11 }}
          >
            {getInitials(task.assignedTo?.name)}
          </Avatar>
          <span className="truncate text-sm">{task.assignedTo?.name}</span>
        </div>
      ),
    },
    {
      title: "Due date",
      dataIndex: "dueDate",
      key: "dueDate",
      width: 130,
      render: (_, task) => {
        const overdue = isOverdue(task.dueDate) && task.status !== "Done";
        return (
          <span className={overdue ? "text-red-500" : "text-slate-500"}>
            {formatDate(task.dueDate)}
          </span>
        );
      },
    },
    {
      title: "",
      key: "actions",
      width: 48,
      render: (_, task) => {
        const items = rowMenu(task);
        if (!items.length) return null;
        return (
          <Dropdown
            trigger={["click"]}
            menu={{
              items,
              onClick: ({ key, domEvent }) => {
                domEvent.stopPropagation();
                if (key === "edit") onEdit(task);
                if (key === "delete") onDelete(task);
              },
            }}
          >
            <MoreOutlined
              className="cursor-pointer text-slate-400 hover:text-slate-700"
              onClick={(e) => e.stopPropagation()}
            />
          </Dropdown>
        );
      },
    },
  ];

  return (
    <div className="rounded-xl bg-white p-2 shadow-sm">
      <Table<Task>
        rowKey="_id"
        columns={columns}
        dataSource={tasks}
        loading={isLoading}
        pagination={false}
        scroll={{ x: 720 }}
        locale={{
          emptyText: <Empty description="No tasks found" />,
        }}
        onRow={(task) => ({
          onClick: () => onView(task),
          className: "cursor-pointer",
        })}
      />

      {/* Infinite-scroll sentinel + status footer */}
      <div ref={sentinelRef} className="flex h-12 items-center justify-center">
        {isFetchingNextPage && <Spin />}
        {!hasNextPage && tasks.length > 0 && (
          <span className="text-xs text-slate-400">
            Showing all {total} task{total === 1 ? "" : "s"}
          </span>
        )}
      </div>
    </div>
  );
};

export default TaskListView;
