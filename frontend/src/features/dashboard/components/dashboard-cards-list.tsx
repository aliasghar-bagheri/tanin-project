import DashboardCard from "@/shared/components/ui/dashboard-card";
import { setCookieOnReq } from "@/shared/lib/utils";
import { getDashboardCardDataApi } from "@/features/dashboard/services/dashboard.service";
import { cookies } from "next/headers";

export default async function DashboardCardsList() {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const data = await getDashboardCardDataApi(options);

  const { total, completed, rejected, draft, purchased } = data || {};

  return (
    <>
      <DashboardCard
        href="/inquiries"
        title="کل مناقصات"
        type="total"
        value={total || 0}
        className="col-span-full"
      />
      <DashboardCard
        href="/inquiries?status=confirmed"
        title="کامل شده"
        type="completed"
        value={completed || 0}
      />
      <DashboardCard
        href="/inquiries?status=rejected"
        title="مختومه"
        type="rejected"
        value={rejected || 0}
      />
      <DashboardCard
        href="/inquiries?status=under_review"
        title="پیش نویس"
        type="draft"
        value={draft || 0}
      />
      <DashboardCard
        href="/inquiries?status=purchased"
        title="پروژه خرید"
        type="purchased"
        value={purchased || 0}
      />
    </>
  );
}
