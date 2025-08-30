import { DataTable } from '@/shared/components/ui/data-table';
import FilterSelector from '@/shared/components/ui/filter-selector';
import Pagination from '@/shared/components/ui/pagination';
import React, { Suspense } from 'react';
import { systemLogsColumns } from './columns';
import { cookies } from 'next/headers';
import { setCookieOnReq } from '@/shared/lib/utils';
import { getAllSystemLogsApi } from '../services/system-log.service';

export default async function SystemLogsListTable({ queries }: { queries: string }) {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);
  const systemLogsData = await getAllSystemLogsApi({ queries, options });

  return (
    <>
      <DataTable columns={systemLogsColumns} data={systemLogsData?.data} />
      <div className="w-full flex items-center justify-between gap-x-2">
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
          <Pagination totalPages={systemLogsData?.pagination?.total_page || 0} />
        </Suspense>
      </div>
    </>
  );
}
