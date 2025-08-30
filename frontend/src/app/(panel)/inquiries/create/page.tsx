import InquiryFormWrapper from "@/features/inquiry/components/inquiry-form-wrapper";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ایجاد استعلام",
};

export default function InquiryCreatePage() {
  return <InquiryFormWrapper mode="CREATE" />;
}
