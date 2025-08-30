import { setCookieOnReq } from '@/shared/lib/utils';
import { cookies } from 'next/headers';
import { Suspense } from 'react';
import FilterSelector from '@/shared/components/ui/filter-selector';
import { inquiriesColumns } from '@/features/inquiry/components/columns';
import { DataTable } from '@/shared/components/ui/data-table';
import Pagination from '@/shared/components/ui/pagination';
import { getInquiriesUserApi } from '@/features/inquiry/services/inquiry.service';

export default async function UserInquiriesListTable({
  queries,
  userId,
}: {
  queries: string;
  userId: string;
}) {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const userInquiries = await getInquiriesUserApi(userId, { queries, options });

  if (!userInquiries) return null;

  const { user_inquiry, pagination } = userInquiries || {};

  return (
    <>
      <DataTable columns={inquiriesColumns} data={user_inquiry} />

      <div className="flex items-center justify-between gap-x-2">
        <Suspense>
          <FilterSelector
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
          <Pagination totalPages={pagination.total_page || 0} />
        </Suspense>
      </div>
    </>
  );
}
