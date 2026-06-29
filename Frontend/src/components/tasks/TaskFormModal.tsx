import { useEffect } from "react";
import { DatePicker, Form, Input, Modal, Select } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import {
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
  TASK_PRIORITY,
  TASK_STATUS,
} from "@/utils/constants";
import { useCreateTask, useUpdateTask } from "@/hooks/useTasks";
import { useAssignableUsers } from "@/hooks/useUsers";
import { useAuth } from "@/hooks/useAuth";
import { canAssignToOthers } from "@/utils/permissions";
import type { Task, TaskFormValues } from "@/types";

interface TaskFormModalProps {
  open: boolean;
  task: Task | null; // null => create mode
  onClose: () => void;
}

interface FormShape extends Omit<TaskFormValues, "dueDate"> {
  dueDate?: Dayjs | null;
}

const TaskFormModal = ({ open, task, onClose }: TaskFormModalProps) => {
  const [form] = Form.useForm<FormShape>();
  const { user } = useAuth();
  const isEdit = Boolean(task);

  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const saving = createTask.isPending || updateTask.isPending;

  // Admins can assign to anyone; load the user list only for them.
  const canAssign = canAssignToOthers(user);
  const { data: users, isLoading: usersLoading } = useAssignableUsers(
    canAssign && open,
  );

  // Populate / reset the form whenever the modal opens.
  useEffect(() => {
    if (!open) return;
    if (task) {
      form.setFieldsValue({
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate ? dayjs(task.dueDate) : null,
        assignedTo: task.assignedTo?._id,
      });
    } else {
      form.resetFields();
      form.setFieldsValue({
        priority: TASK_PRIORITY.MEDIUM,
        status: TASK_STATUS.OPEN,
        assignedTo: canAssign ? undefined : user?._id,
      });
    }
  }, [open, task, form, canAssign, user]);

  const handleSubmit = async () => {
    const values = await form.validateFields();
    const payload: TaskFormValues = {
      title: values.title,
      description: values.description,
      priority: values.priority,
      status: values.status,
      dueDate: values.dueDate ? values.dueDate.toISOString() : null,
      ...(values.assignedTo ? { assignedTo: values.assignedTo } : {}),
    };

    if (isEdit && task) {
      await updateTask.mutateAsync({ id: task._id, values: payload });
    } else {
      await createTask.mutateAsync(payload);
    }
    onClose();
  };

  return (
    <Modal
      title={isEdit ? "Edit task" : "Create task"}
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      okText={isEdit ? "Save changes" : "Create task"}
      confirmLoading={saving}
      destroyOnClose
      width={1000}
    >
      <Form form={form} layout="vertical" requiredMark={false} className="mt-4">
        <Form.Item
          name="title"
          label="Title"
          rules={[
            { required: true, message: "Title is required" },
            { min: 2, message: "Title must be at least 2 characters" },
          ]}
        >
          <Input placeholder="e.g. Build the login page" />
        </Form.Item>

        <Form.Item name="description" label="Description">
          <Input.TextArea rows={3} placeholder="Add more details (optional)" />
        </Form.Item>

        <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
          <Form.Item
            name="priority"
            label="Priority"
            rules={[{ required: true }]}
          >
            <Select
              options={PRIORITY_OPTIONS.map((p) => ({ label: p, value: p }))}
            />
          </Form.Item>

          <Form.Item name="status" label="Status" rules={[{ required: true }]}>
            <Select
              options={STATUS_OPTIONS.map((s) => ({ label: s, value: s }))}
            />
          </Form.Item>

          <Form.Item name="dueDate" label="Due date">
            <DatePicker className="w-full" format="DD MMM YYYY" />
          </Form.Item>

          {canAssign && (
            <Form.Item name="assignedTo" label="Assign to">
              <Select
                loading={usersLoading}
                showSearch
                optionFilterProp="label"
                placeholder="Select a team member"
                options={(users ?? []).map((u) => ({
                  label: `${u.name} (${u.email})`,
                  value: u._id,
                }))}
              />
            </Form.Item>
          )}
        </div>
      </Form>
    </Modal>
  );
};

export default TaskFormModal;
