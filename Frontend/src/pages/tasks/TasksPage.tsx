import { useState } from "react";
import { Button, Modal, Segmented, Typography } from "antd";
import {
  AppstoreOutlined,
  ExclamationCircleFilled,
  PlusOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import TaskFilters from "@/components/tasks/TaskFilters";
import KanbanBoard from "@/components/tasks/KanbanBoard";
import TaskListView from "@/components/tasks/TaskListView";
import TaskFormModal from "@/components/tasks/TaskFormModal";
import TaskDetailModal from "@/components/tasks/TaskDetailModal";
import { useKanbanTasks, useDeleteTask } from "@/hooks/useTasks";
import type { Task, TaskFilters as Filters } from "@/types";

type ViewMode = "board" | "list";

const TasksPage = () => {
  const [view, setView] = useState<ViewMode>("board");
  const [filters, setFilters] = useState<Filters>({});

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [detailTaskId, setDetailTaskId] = useState<string | null>(null);

  const deleteTask = useDeleteTask();
  const boardQuery = useKanbanTasks(filters);

  const openCreate = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const openEdit = (task: Task) => {
    setDetailTaskId(null);
    setEditingTask(task);
    setFormOpen(true);
  };

  const openDetail = (task: Task) => setDetailTaskId(task._id);

  const confirmDelete = (task: Task) => {
    Modal.confirm({
      title: "Delete this task?",
      icon: <ExclamationCircleFilled />,
      content: `"${task.title}" will be permanently removed.`,
      okText: "Delete",
      okButtonProps: { danger: true },
      onOk: async () => {
        await deleteTask.mutateAsync(task._id);
        setDetailTaskId(null);
      },
    });
  };

  return (
    <div className="flex h-full w-full flex-col">
      {/* Page header */}
      <div className="mb-4 flex flex-shrink-0 flex-wrap items-center justify-between gap-3">
        <div>
          <Typography.Title level={3} className="!mb-0">
            Tasks
          </Typography.Title>
          <Typography.Text type="secondary">
            Create, assign and track your team&apos;s work.
          </Typography.Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
          New task
        </Button>
      </div>

      {/* Toolbar: filters + view toggle */}
      <div className="mb-4 flex flex-shrink-0 flex-wrap items-center justify-between gap-3">
        <TaskFilters filters={filters} onChange={setFilters} />
        <Segmented<ViewMode>
          value={view}
          onChange={(v) => setView(v)}
          options={[
            { label: "Board", value: "board", icon: <AppstoreOutlined /> },
            { label: "List", value: "list", icon: <UnorderedListOutlined /> },
          ]}
        />
      </div>

      {/* Views */}
      <div className="min-h-0 flex-1">
        {view === "board" ? (
          <KanbanBoard
            tasks={boardQuery.data ?? []}
            loading={boardQuery.isLoading}
            onView={openDetail}
            onEdit={openEdit}
            onDelete={confirmDelete}
          />
        ) : (
          <div className="h-full overflow-auto thin-scrollbar">
            <TaskListView
              filters={filters}
              onView={openDetail}
              onEdit={openEdit}
              onDelete={confirmDelete}
            />
          </div>
        )}
      </div>

      {/* Modals */}
      <TaskFormModal
        open={formOpen}
        task={editingTask}
        onClose={() => setFormOpen(false)}
      />
      <TaskDetailModal
        open={Boolean(detailTaskId)}
        taskId={detailTaskId}
        onClose={() => setDetailTaskId(null)}
        onEdit={openEdit}
        onDelete={confirmDelete}
      />
    </div>
  );
};

export default TasksPage;
