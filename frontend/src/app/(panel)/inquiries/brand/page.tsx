import InquiryBrandList from "@/features/inquiry/components/brand/brand-list";
import { Metadata } from "next";
import queryString from "query-string";

export const metadata: Metadata = {
  title: "لیست برند های استعلام",
};

export default async function InquiryBrandPage(props: {
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const params = await props.searchParams;
  const queries = queryString.stringify(params);

  return <InquiryBrandList queries={queries} />;
}
