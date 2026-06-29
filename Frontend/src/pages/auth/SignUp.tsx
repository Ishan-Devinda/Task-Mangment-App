import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Form, Input, Typography, message } from "antd";
import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";
import { registerApi } from "@/services/authApi";
import { useAppDispatch } from "@/redux/hooks";
import { setCredentials } from "@/redux/authSlice";
import { getErrorMessage } from "@/utils/helpers";
import type { RegisterRequest } from "@/types";

const SignUp = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values: RegisterRequest) => {
    setLoading(true);
    try {
      const res = await registerApi(values);
      const { user, token } = res.data.data;
      dispatch(setCredentials({ user, token }));
      message.success("Account created. Welcome to TaskFlow!");
      navigate("/tasks", { replace: true });
    } catch (error) {
      message.error(getErrorMessage(error, "Could not create your account."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Typography.Title level={3} className="!mb-1">
        Create account
      </Typography.Title>
      <Typography.Text type="secondary">
        Start managing your team&apos;s tasks today.
      </Typography.Text>

      <Form layout="vertical" onFinish={onFinish} className="mt-6" requiredMark={false}>
        <Form.Item
          name="name"
          label="Full name"
          rules={[
            { required: true, message: "Name is required" },
            { min: 2, message: "Name must be at least 2 characters" },
          ]}
        >
          <Input prefix={<UserOutlined />} placeholder="Jane Developer" size="large" />
        </Form.Item>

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
          rules={[
            { required: true, message: "Password is required" },
            { min: 6, message: "Password must be at least 6 characters" },
          ]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder="••••••••" size="large" />
        </Form.Item>

        <Button type="primary" htmlType="submit" block size="large" loading={loading}>
          Create account
        </Button>
      </Form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/sign-in" className="font-medium text-indigo-600">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default SignUp;
