import { Suspense } from 'react';
import UsersListTableHeader from './users-list-table-header';
import DataTableSkeleton from '@/shared/components/ui/data-table-skeleton';
import UsersListTable from './users-list-table';
import { userColumns } from './columns';
import ContainerSection from '@/shared/components/ui/container-section';

export default function UsersList({ queries }: { queries: string }) {
  return (
    <ContainerSection className="space-y-3">
      <UsersListTableHeader />
      <Suspense fallback={<DataTableSkeleton columns={userColumns} />} key={queries}>
        <UsersListTable queries={queries} />
      </Suspense>
    </ContainerSection>
  );
}
