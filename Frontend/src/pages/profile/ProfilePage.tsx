import { useState } from "react";
import {
  Avatar,
  Button,
  Card,
  Col,
  Form,
  Input,
  Row,
  Tag,
  Typography,
  message,
} from "antd";
import { changePasswordApi, updateProfileApi } from "@/services/authApi";
import { useAppDispatch } from "@/redux/hooks";
import { setUser } from "@/redux/authSlice";
import { useAuth } from "@/hooks/useAuth";
import { getErrorMessage, getInitials } from "@/utils/helpers";
import { ROLES } from "@/utils/constants";
import type { ChangePasswordRequest, UpdateProfileRequest } from "@/types";

const ProfilePage = () => {
  const dispatch = useAppDispatch();
  const { user } = useAuth();
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordForm] = Form.useForm();

  const handleProfile = async (values: UpdateProfileRequest) => {
    setSavingProfile(true);
    try {
      const res = await updateProfileApi(values);
      dispatch(setUser(res.data.data.user));
      message.success("Profile updated");
    } catch (error) {
      message.error(getErrorMessage(error));
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePassword = async (values: ChangePasswordRequest) => {
    setSavingPassword(true);
    try {
      await changePasswordApi(values);
      message.success("Password changed");
      passwordForm.resetFields();
    } catch (error) {
      message.error(getErrorMessage(error));
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="w-full">
      <Typography.Title level={3}>My Profile</Typography.Title>

      <Card className="!mb-4">
        <div className="flex items-center gap-4">
          <Avatar
            size={64}
            style={{ backgroundColor: "#4f46e5", fontSize: 24 }}
          >
            {getInitials(user?.name)}
          </Avatar>
          <div>
            <div className="text-lg font-semibold">{user?.name}</div>
            <div className="text-slate-500">{user?.email}</div>
            <Tag
              className="!mt-1"
              color={user?.role === ROLES.ADMIN ? "purple" : "blue"}
            >
              {user?.role === ROLES.ADMIN ? "Administrator" : "Team Member"}
            </Tag>
          </div>
        </div>
      </Card>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="Account details">
            <Form
              layout="vertical"
              requiredMark={false}
              initialValues={{ name: user?.name, email: user?.email }}
              onFinish={handleProfile}
            >
              <Form.Item
                name="name"
                label="Full name"
                rules={[{ required: true, min: 2 }]}
              >
                <Input />
              </Form.Item>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: "Email is required" },
                  { type: "email", message: "Enter a valid email" },
                ]}
              >
                <Input />
              </Form.Item>
              <Button type="primary" htmlType="submit" loading={savingProfile}>
                Save changes
              </Button>
            </Form>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card title="Change password">
            <Form
              form={passwordForm}
              layout="vertical"
              requiredMark={false}
              onFinish={handlePassword}
            >
              <Form.Item
                name="currentPassword"
                label="Current password"
                rules={[
                  { required: true, message: "Current password is required" },
                ]}
              >
                <Input.Password />
              </Form.Item>
              <Form.Item
                name="newPassword"
                label="New password"
                rules={[
                  { required: true, message: "New password is required" },
                  { min: 6, message: "Password must be at least 6 characters" },
                ]}
              >
                <Input.Password />
              </Form.Item>
              <Button type="primary" htmlType="submit" loading={savingPassword}>
                Update password
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ProfilePage;
