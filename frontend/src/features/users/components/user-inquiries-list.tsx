import { Suspense } from "react";
import UserInquiriesListTable from "./user-inquiries-list-table";
import UserInquiriesListHeader from "./user-inquiries-list-header";
import DataTableSkeleton from "@/shared/components/ui/data-table-skeleton";
import { inquiriesColumns } from "@/features/inquiry/components/columns";

export default function UserInquiriesList({
  queries,
  userId,
}: {
  queries: string;
  userId: string;
}) {
  return (
    <div>
      <UserInquiriesListHeader />
      <Suspense fallback={<DataTableSkeleton columns={inquiriesColumns} />}>
        <UserInquiriesListTable queries={queries} userId={userId} />
      </Suspense>
    </div>
  );
}
