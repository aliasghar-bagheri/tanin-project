import InquiryLogList from "@/features/system-log/components/inquiry-log-list";
import queryString from "query-string";

export default async function LogInquiryPage(props: {
  params: Promise<{ inquiryId: string }>;
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;

  const { inquiryId } = params || {};

  const queries = queryString.stringify(searchParams);

  return <InquiryLogList queries={queries} inquiryId={inquiryId} />;
}
