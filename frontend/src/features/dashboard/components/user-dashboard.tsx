import DataTableSkeleton from "@/shared/components/ui/data-table-skeleton";
import { Suspense } from "react";
import { recentInquiriesColumns } from "./columns";
import RecentInquiresTable from "./recent-inquires-table";

export default function UserDashboard() {
  return (
    <div className="w-full space-y-5">
      <Suspense fallback={<DataTableSkeleton columns={recentInquiriesColumns} />}>
        <RecentInquiresTable />
      </Suspense>
    </div>
  );
}
