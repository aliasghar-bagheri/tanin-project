import { Metadata } from "next";
import queryString from "query-string";
import SystemLogsList from "@/features/system-log/components/system-logs-list";

export const metadata: Metadata = {
  title: "لیست لاگ های سیستم",
};

export default async function SystemLogsPage(props: {
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const params = await props.searchParams;
  const queries = queryString.stringify(params);

  return <SystemLogsList queries={queries} />;
}
