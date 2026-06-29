import { useEffect, useMemo, useState } from "react";
import {
  DragDropContext,
  Draggable,
  Droppable,
  type DropResult,
} from "@hello-pangea/dnd";
import { Badge, Empty, Spin } from "antd";
import TaskCard from "./TaskCard";
import { STATUS_COLUMNS, STATUS_META } from "@/utils/constants";
import { useUpdateTask } from "@/hooks/useTasks";
import { useAuth } from "@/hooks/useAuth";
import { canEditTask } from "@/utils/permissions";
import type { Task, TaskStatus } from "@/types";

interface KanbanBoardProps {
  tasks: Task[];
  loading: boolean;
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

type Grouped = Record<TaskStatus, Task[]>;

const groupByStatus = (tasks: Task[]): Grouped => {
  const base = STATUS_COLUMNS.reduce(
    (acc, status) => ({ ...acc, [status]: [] }),
    {} as Grouped,
  );
  for (const task of tasks) {
    (base[task.status] ??= []).push(task);
  }
  return base;
};

const KanbanBoard = ({
  tasks,
  loading,
  onView,
  onEdit,
  onDelete,
}: KanbanBoardProps) => {
  const { user } = useAuth();
  const updateTask = useUpdateTask();

  const [columns, setColumns] = useState<Grouped>(() => groupByStatus(tasks));
  useEffect(() => setColumns(groupByStatus(tasks)), [tasks]);

  const counts = useMemo(
    () =>
      STATUS_COLUMNS.reduce(
        (acc, s) => ({ ...acc, [s]: columns[s]?.length ?? 0 }),
        {} as Record<TaskStatus, number>,
      ),
    [columns],
  );

  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;

    const from = source.droppableId as TaskStatus;
    const to = destination.droppableId as TaskStatus;
    if (from === to && source.index === destination.index) return;

    const moved = columns[from].find((t) => t._id === draggableId);
    if (!moved) return;

    // Permission guard — only those allowed to edit can move a card.
    if (!canEditTask(user, moved)) return;

    // Optimistic local update
    const next: Grouped = {
      ...columns,
      [from]: columns[from].filter((t) => t._id !== draggableId),
    };
    const updatedTask = { ...moved, status: to };
    const destItems = [...next[to]];
    destItems.splice(destination.index, 0, updatedTask);
    next[to] = destItems;
    setColumns(next);

    // Persist only when the column (status) actually changed
    if (from !== to) {
      updateTask.mutate({ id: draggableId, values: { status: to } });
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex h-full gap-4 overflow-x-auto pb-4 thin-scrollbar">
        {STATUS_COLUMNS.map((status) => (
          <div
            key={status}
            className="flex h-full w-80 flex-shrink-0 flex-col rounded-xl bg-[#4B4B4B0A]"
          >
            <div
              className="flex items-center justify-between rounded-t-xl border-b-2 px-3 py-2.5"
              style={{ borderColor: STATUS_META[status].accent }}
            >
              <span className="text-sm font-semibold text-slate-700">
                {status}
              </span>
              <Badge
                count={counts[status]}
                showZero
                style={{ backgroundColor: STATUS_META[status].accent }}
              />
            </div>

            <Droppable droppableId={status}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={`min-h-[120px] flex-1 overflow-y-auto p-2 thin-scrollbar transition-colors ${
                    snapshot.isDraggingOver ? "bg-indigo-50" : ""
                  }`}
                >
                  {columns[status]?.length === 0 &&
                    !snapshot.isDraggingOver && (
                      <div className="pt-8">
                        <Empty
                          image={Empty.PRESENTED_IMAGE_SIMPLE}
                          description="No tasks"
                        />
                      </div>
                    )}

                  {columns[status]?.map((task, index) => (
                    <Draggable
                      key={task._id}
                      draggableId={task._id}
                      index={index}
                    >
                      {(dragProvided, dragSnapshot) => (
                        <div
                          ref={dragProvided.innerRef}
                          {...dragProvided.draggableProps}
                          {...dragProvided.dragHandleProps}
                        >
                          <TaskCard
                            task={task}
                            onView={onView}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            dragging={dragSnapshot.isDragging}
                          />
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
