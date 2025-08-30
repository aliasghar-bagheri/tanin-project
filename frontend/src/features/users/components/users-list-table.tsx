import Filter from '@/shared/components/ui/filter-selector';
import { Suspense } from 'react';
import { userColumns } from './columns';
import { cookies } from 'next/headers';
import { setCookieOnReq } from '@/shared/lib/utils';
import { getAllUsersApi } from '@/features/auth/services/auth.service';
import { DataTable } from '@/shared/components/ui/data-table';
import Pagination from '@/shared/components/ui/pagination';

export default async function UsersListTable({ queries }: { queries: string }) {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const usersData = await getAllUsersApi({ queries, options });

  return (
    <>
      <DataTable columns={userColumns} data={usersData?.data} />

      <div className="flex items-center justify-between gap-x-2">
        <Suspense>
          <Filter
            name="per_page"
            placeholder="10"
            options={[
              {
                label: '10',
                value: '10',
              },
              {
                label: '20',
                value: '20',
              },
            ]}
          />
          <Pagination totalPages={usersData?.pagination.total_pages || 0} />
        </Suspense>
      </div>
    </>
  );
}
