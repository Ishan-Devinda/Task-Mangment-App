import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Layout, Menu, Grid, Drawer, Avatar, Dropdown, Typography } from "antd";
import {
  CheckSquareOutlined,
  TeamOutlined,
  UserOutlined,
  LogoutOutlined,
  MenuOutlined,
  ProfileOutlined,
} from "@ant-design/icons";
import { useAuth } from "@/hooks/useAuth";
import { getInitials } from "@/utils/helpers";

const { Header, Sider, Content } = Layout;
const { useBreakpoint } = Grid;

const Brand = ({ collapsed = false }: { collapsed?: boolean }) => (
  <div className="flex items-center gap-2 px-4 h-16 text-slate-900">
    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500 font-bold text-white">
      T
    </div>
    {!collapsed && <span className="text-lg font-semibold">TaskFlow</span>}
  </div>
);

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const screens = useBreakpoint();
  const isMobile = !screens.lg;
  const { user, isAdmin, logout } = useAuth();

  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sidebar navigation items (Users is admin only).
  const navItems = [
    { key: "/tasks", icon: <CheckSquareOutlined />, label: "Tasks" },
    ...(isAdmin
      ? [{ key: "/users", icon: <TeamOutlined />, label: "Team" }]
      : []),
    { key: "/profile", icon: <UserOutlined />, label: "Profile" },
  ];

  const handleNavigate = (key: string) => {
    navigate(key);
    setDrawerOpen(false);
  };

  const menu = (
    <Menu
      theme="light"
      mode="inline"
      selectedKeys={[`/${location.pathname.split("/")[1]}`]}
      items={navItems}
      onClick={({ key }) => handleNavigate(key)}
      className="border-0 !bg-transparent"
    />
  );

  const userMenu = {
    items: [
      { key: "profile", icon: <ProfileOutlined />, label: "My Profile" },
      { type: "divider" as const },
      {
        key: "logout",
        icon: <LogoutOutlined />,
        label: "Sign out",
        danger: true,
      },
    ],
    onClick: ({ key }: { key: string }) => {
      if (key === "logout") logout();
      if (key === "profile") navigate("/profile");
    },
  };

  return (
    <Layout className="h-screen">
      {/* Desktop sidebar */}
      {!isMobile && (
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          theme="light"
          width={230}
          className="bg-[#F9FAFB] h-full"
          style={{ borderRight: "1px solid #E5E7EB" }}
        >
          <Brand collapsed={collapsed} />
          {menu}
        </Sider>
      )}

      {/* Mobile drawer */}
      <Drawer
        placement="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width={230}
        styles={{
          body: { padding: 0, background: "#ffffff" },
          header: { display: "none" },
        }}
      >
        <Brand />
        {menu}
      </Drawer>

      <Layout className="!bg-white h-screen">
        <Header className="flex items-center justify-between !bg-white px-4 shadow-sm sticky top-0 z-10">
          <div className="flex items-center gap-3">
            {isMobile && (
              <MenuOutlined
                className="text-lg cursor-pointer"
                onClick={() => setDrawerOpen(true)}
              />
            )}
            <Typography.Text className="!text-base !font-medium text-slate-600">
              {navItems.find((i) => location.pathname.startsWith(i.key))
                ?.label ?? "Tasks"}
            </Typography.Text>
          </div>

          <Dropdown menu={userMenu} trigger={["click"]} placement="bottomRight">
            <div className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 hover:bg-slate-100">
              <Avatar style={{ backgroundColor: "#4f46e5" }} size="small">
                {getInitials(user?.name)}
              </Avatar>
              {!isMobile && (
                <span className="text-sm font-medium text-slate-700">
                  {user?.name}
                </span>
              )}
            </div>
          </Dropdown>
        </Header>

        <Content className="!bg-white p-4 md:p-6 overflow-auto">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
