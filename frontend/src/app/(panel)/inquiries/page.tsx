import { Metadata } from "next";
import queryString from "query-string";
import InquiriesList from "@/features/inquiry/components/inquiries-list";

export const metadata: Metadata = {
  title: "لیست استعلام ها",
};

export default async function TenderListPage(props: {
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const params = await props.searchParams;
  const queries = queryString.stringify(params);

  return <InquiriesList queries={queries} />;
}
