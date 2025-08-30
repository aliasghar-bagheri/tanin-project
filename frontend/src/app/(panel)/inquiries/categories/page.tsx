import InquiryCategoriesList from "@/features/inquiry/components/category/inquiry-categories-list";
import { Metadata } from "next";
import queryString from "query-string";

export const metadata: Metadata = {
  title: "لیست دسته بندی های استعلام",
};

export default async function InquiryCategorisPage(props: {
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const params = await props.searchParams;
  const queries = queryString.stringify(params);

  return <InquiryCategoriesList queries={queries} />;
}
