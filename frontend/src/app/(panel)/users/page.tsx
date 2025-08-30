import { Metadata } from "next";
import queryString from "query-string";
import UsersList from "@/features/users/components/users-list";

export const metadata: Metadata = {
  title: "لیست کاربران",
};

export default async function UsersListPage(props: {
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const params = await props.searchParams;
  const queries = queryString.stringify(params);

  return <UsersList queries={queries} />;
}
