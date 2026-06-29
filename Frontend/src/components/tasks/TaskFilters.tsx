import { useEffect, useState } from "react";
import { Input, Select } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from "@/utils/constants";
import type { TaskFilters as Filters, TaskPriority, TaskStatus } from "@/types";

interface TaskFiltersProps {
  filters: Filters;
  onChange: (next: Filters) => void;
}

const TaskFilters = ({ filters, onChange }: TaskFiltersProps) => {
  const [search, setSearch] = useState(filters.search ?? "");

  // Debounce the free-text search.
  useEffect(() => {
    const id = setTimeout(() => {
      if (search !== (filters.search ?? "")) {
        onChange({ ...filters, search: search || undefined });
      }
    }, 350);
    return () => clearTimeout(id);
  }, [search]);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Input
        allowClear
        prefix={<SearchOutlined className="text-slate-400" />}
        placeholder="Search by title…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="!w-full sm:!w-64"
      />

      <Select<TaskStatus>
        allowClear
        placeholder="Status"
        className="!w-36"
        value={filters.status}
        onChange={(status) => onChange({ ...filters, status })}
        options={STATUS_OPTIONS.map((s) => ({ label: s, value: s }))}
      />

      <Select<TaskPriority>
        allowClear
        placeholder="Priority"
        className="!w-32"
        value={filters.priority}
        onChange={(priority) => onChange({ ...filters, priority })}
        options={PRIORITY_OPTIONS.map((p) => ({ label: p, value: p }))}
      />
    </div>
  );
};

export default TaskFilters;
