import { useState } from "react";
import { Avatar, Input, Select, Switch, Table, Tag, Tooltip, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { SearchOutlined } from "@ant-design/icons";
import { useUsers, useUpdateUserRole, useUpdateUserStatus } from "@/hooks/useUsers";
import { useAuth } from "@/hooks/useAuth";
import { ROLES } from "@/utils/constants";
import { formatDate, getInitials } from "@/utils/helpers";
import type { Role, User } from "@/types";

const PAGE_SIZE = 10;

const UsersPage = () => {
  const { user: currentUser } = useAuth();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching } = useUsers({
    search: search || undefined,
    page,
    limit: PAGE_SIZE,
  });
  const updateRole = useUpdateUserRole();
  const updateStatus = useUpdateUserStatus();

  const columns: ColumnsType<User> = [
    {
      title: "Name",
      key: "name",
      render: (_, u) => (
        <div className="flex items-center gap-2">
          <Avatar style={{ backgroundColor: "#6366f1" }}>{getInitials(u.name)}</Avatar>
          <div className="leading-tight">
            <div className="font-medium">{u.name}</div>
            <div className="text-xs text-slate-400">{u.email}</div>
          </div>
        </div>
      ),
    },
    {
      title: "Role",
      key: "role",
      width: 160,
      render: (_, u) => {
        const isSelf = u._id === currentUser?._id;
        return (
          <Tooltip title={isSelf ? "You can't change your own role" : ""}>
            <Select<Role>
              value={u.role}
              disabled={isSelf || updateRole.isPending}
              style={{ width: 120 }}
              onChange={(role) => updateRole.mutate({ id: u._id, role })}
              options={[
                { label: "Admin", value: ROLES.ADMIN },
                { label: "User", value: ROLES.USER },
              ]}
            />
          </Tooltip>
        );
      },
    },
    {
      title: "Status",
      key: "status",
      width: 130,
      render: (_, u) => {
        const isSelf = u._id === currentUser?._id;
        return (
          <div className="flex items-center gap-2">
            <Switch
              size="small"
              checked={u.isActive}
              disabled={isSelf || updateStatus.isPending}
              onChange={(isActive) => updateStatus.mutate({ id: u._id, isActive })}
            />
            <Tag color={u.isActive ? "success" : "default"}>
              {u.isActive ? "Active" : "Disabled"}
            </Tag>
          </div>
        );
      },
    },
    {
      title: "Joined",
      key: "createdAt",
      width: 130,
      render: (_, u) => <span className="text-slate-500">{formatDate(u.createdAt)}</span>,
    },
  ];

  return (
    <div className="w-full">
      <div className="mb-4">
        <Typography.Title level={3} className="!mb-0">
          Team
        </Typography.Title>
        <Typography.Text type="secondary">
          Manage roles and account access for your team members.
        </Typography.Text>
      </div>

      <div className="mb-3">
        <Input
          allowClear
          prefix={<SearchOutlined className="text-slate-400" />}
          placeholder="Search by name or email…"
          className="!w-full sm:!w-72"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      <div className="rounded-xl bg-white p-2 shadow-sm">
        <Table<User>
          rowKey="_id"
          columns={columns}
          dataSource={data?.users ?? []}
          loading={isLoading || isFetching}
          scroll={{ x: 640 }}
          pagination={{
            current: page,
            pageSize: PAGE_SIZE,
            total: data?.pagination.total ?? 0,
            onChange: setPage,
            showSizeChanger: false,
          }}
        />
      </div>
    </div>
  );
};

export default UsersPage;
