"use client";

import DashboardCard from "@/shared/components/ui/dashboard-card";
import { useGetCompanyInquiryStatus } from "../hooks/useCompany";
import { LoaderIcon } from "lucide-react";

export default function CompanyInquiryStatus({ companyId }: { companyId: string | number }) {
  const { data, isPending } = useGetCompanyInquiryStatus(companyId);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2">
      {isPending && (
        <div className="col-span-full">
          <LoaderIcon className="animate-spin mx-auto" />
        </div>
      )}
      {data && (
        <>
          <DashboardCard title="کل مناقصات" type="total" value={data.total || 0} />
          <DashboardCard title="کامل شده" type="completed" value={data.completed || 0} />
          <DashboardCard title="رد شده" type="rejected" value={data.rejected || 0} />
          <DashboardCard title="پیش نویس" type="draft" value={data.draft || 0} />
          <DashboardCard title="خرید شده" type="purchased" value={data.purchased || 0} />
        </>
      )}
    </div>
  );
}
