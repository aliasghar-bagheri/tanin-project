import CompanyFormWrapper from "@/features/company/components/company-form-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ایجاد شرکت",
};

export default function CompanyCreatePage() {
  return <CompanyFormWrapper mode="CREATE" />;
}
