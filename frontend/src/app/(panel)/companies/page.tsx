import { Metadata } from "next";
import queryString from "query-string";
import CompaniesList from "@/features/company/components/companies-list";

export const metadata: Metadata = {
  title: "لیست شرکت ها",
};

export default async function CompaniesListPage(props: {
  searchParams: Promise<{ [key: string]: string }>;
}) {
  const params = await props.searchParams;
  const queries = queryString.stringify(params);

  return <CompaniesList queries={queries} />;
}
