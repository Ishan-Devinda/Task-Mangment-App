import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Form, Input, Typography } from "antd";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { loginApi } from "@/services/authApi";
import { useAppDispatch } from "@/redux/hooks";
import { setCredentials } from "@/redux/authSlice";
import { getErrorMessage } from "@/utils/helpers";
import type { LoginRequest } from "@/types";
import { message } from "antd";

const Login = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: LoginRequest) => {
    setLoading(true);
    try {
      const res = await loginApi(values);
      const { user, token } = res.data.data;
      dispatch(setCredentials({ user, token }));
      message.success(`Welcome back, ${user.name.split(" ")[0]}!`);
      navigate(user.mustChangePassword ? "/change-credentials" : "/tasks", {
        replace: true,
      });
    } catch (error) {
      message.error(getErrorMessage(error, "Invalid email or password."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Typography.Title level={3} className="!mb-1">
        Sign in
      </Typography.Title>
      <Typography.Text type="secondary">
        Welcome back! Please enter your details.
      </Typography.Text>

      <Form layout="vertical" onFinish={onFinish} className="mt-6" requiredMark={false}>
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Email is required" },
            { type: "email", message: "Enter a valid email" },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="you@example.com" size="large" />
        </Form.Item>

        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true, message: "Password is required" }]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="••••••••" size="large" />
        </Form.Item>

        <Button type="primary" htmlType="submit" block size="large" loading={loading}>
          Sign in
        </Button>
      </Form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <Link to="/sign-up" className="font-medium text-indigo-600">
          Create one
        </Link>
      </p>
    </div>
  );
};

export default Login;
