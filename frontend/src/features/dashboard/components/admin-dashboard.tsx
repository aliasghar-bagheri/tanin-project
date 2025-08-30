import { Suspense } from 'react';
import { CardsSkeleton, SkeletonTable } from '@/shared/components/ui/skeleton';
import DashboardCardsList from './dashboard-cards-list';
import RecentUsersTable from './recent-users-table';
import RecentInquiresTable from './recent-inquires-table';

export default function AdminDashboard() {
  return (
    <>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2">
        <Suspense fallback={<CardsSkeleton />}>
          <DashboardCardsList />
        </Suspense>
      </div>
      <div className="space-y-5">
        <h2 className="text-lg font-semibold text-gray-600">جدول کاربران اخیر</h2>
        <Suspense fallback={<SkeletonTable />}>
          <RecentUsersTable />
        </Suspense>
      </div>
      <div className="space-y-5">
        <h2 className="text-lg font-semibold text-gray-600">جدول استعلامات اخیر</h2>
        <Suspense fallback={<SkeletonTable />}>
          <RecentInquiresTable />
        </Suspense>
      </div>
    </>
  );
}
