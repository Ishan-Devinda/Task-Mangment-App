import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Alert, Button, Form, Input, Typography, message } from "antd";
import {
  changePasswordApi,
  getMeApi,
  updateProfileApi,
} from "@/services/authApi";
import { useAppDispatch } from "@/redux/hooks";
import { setUser } from "@/redux/authSlice";
import { useAuth } from "@/hooks/useAuth";
import { getErrorMessage } from "@/utils/helpers";

interface FormValues {
  name: string;
  email: string;
  currentPassword: string;
  newPassword: string;
}

const ChangeCredentials = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, mustChangePassword } = useAuth();
  const [loading, setLoading] = useState(false);

  if (!isAuthenticated) return <Navigate to="/sign-in" replace />;
  if (!mustChangePassword) return <Navigate to="/tasks" replace />;

  const onFinish = async (values: FormValues) => {
    setLoading(true);
    try {
      // 1) Update name + email
      await updateProfileApi({ name: values.name, email: values.email });
      // 2) Change password (clears mustChangePassword on the server)
      await changePasswordApi({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
      });
      // 3) Refresh the user in Redux so guards let us through
      const me = await getMeApi();
      dispatch(setUser(me.data.data.user));
      message.success("Credentials updated. Welcome aboard!");
      navigate("/tasks", { replace: true });
    } catch (error) {
      message.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
        <Typography.Title level={3} className="!mb-1">
          Secure your admin account
        </Typography.Title>
        <Typography.Text type="secondary">
          This is the default admin account. Set your real details to continue.
        </Typography.Text>

        <Alert
          type="warning"
          showIcon
          className="!my-4"
          message="You must change the default email and password before using the app."
        />

        <Form
          layout="vertical"
          requiredMark={false}
          initialValues={{ name: user?.name, email: user?.email }}
          onFinish={onFinish}
        >
          <Form.Item
            name="name"
            label="Full name"
            rules={[{ required: true, min: 2 }]}
          >
            <Input size="large" placeholder="Your name" />
          </Form.Item>

          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Email is required" },
              { type: "email", message: "Enter a valid email" },
            ]}
          >
            <Input size="large" placeholder="admin@yourcompany.com" />
          </Form.Item>

          <Form.Item
            name="currentPassword"
            label="Current (default) password"
            rules={[
              { required: true, message: "Current password is required" },
            ]}
          >
            <Input.Password size="large" placeholder="Default password" />
          </Form.Item>

          <Form.Item
            name="newPassword"
            label="New password"
            rules={[
              { required: true, message: "New password is required" },
              { min: 6, message: "Password must be at least 6 characters" },
            ]}
          >
            <Input.Password
              size="large"
              placeholder="Choose a strong password"
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            loading={loading}
          >
            Save & continue
          </Button>
        </Form>
      </div>
    </div>
  );
};

export default ChangeCredentials;
