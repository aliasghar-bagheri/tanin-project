import { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import UserFormWrapper from "@/features/auth/components/user-form-wrapper";
import { setCookieOnReq } from "@/shared/lib/utils";
import { getUserByIdApi } from "@/features/auth/services/auth.service";

export const metadata: Metadata = {
  title: "ویرایش نقش",
};

export default async function EditUserPage(props: { params: Promise<{ userId: string }> }) {
  const params = await props.params;
  const userId = params.userId;

  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const userData = await getUserByIdApi(userId, options);

  if (!userData) notFound();

  return <UserFormWrapper mode="UPDATE" userId={userId} initialData={userData} />;
}
