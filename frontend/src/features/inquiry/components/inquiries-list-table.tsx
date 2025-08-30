import Filter from '@/shared/components/ui/filter-selector';
import Pagination from '@/shared/components/ui/pagination';
import { setCookieOnReq } from '@/shared/lib/utils';
import { cookies } from 'next/headers';
import { Suspense } from 'react';
import { inquiriesColumns } from './columns';
import { DataTable } from '@/shared/components/ui/data-table';
import { getAllInquiriesApi } from '../services/inquiry.service';

export default async function InquiriesListTable({ queries }: { queries?: string }) {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);
  const inquiries = await getAllInquiriesApi({ queries, options });

  if (!inquiries) return null;

  return (
    <>
      <DataTable columns={inquiriesColumns} data={inquiries?.inquiry} />
      <div className="w-full flex items-center justify-between gap-x-2">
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
          <Pagination totalPages={inquiries?.pagination.total_page || 0} />
        </Suspense>
      </div>
    </>
  );
}
