import UserFormWrapper from "@/features/auth/components/user-form-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ایجاد نقش",
};

export default function CreateUserPage() {
  return <UserFormWrapper mode="CREATE" />;
}
