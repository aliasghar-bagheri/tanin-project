import { cookies } from 'next/headers';
import { DataTable } from '@/shared/components/ui/data-table';
import { setCookieOnReq } from '@/shared/lib/utils';
import { Suspense } from 'react';
import Filter from '@/shared/components/ui/filter-selector';
import Pagination from '@/shared/components/ui/pagination';
import { getInquiryLogsApi } from '../services/system-log.service';
import { systemLogsColumns } from './columns';

export default async function InquiryLogListTable({
  inquiryNumber,
  queries,
}: {
  inquiryNumber: string | number;
  queries: string;
}) {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const inquiryLogsData = await getInquiryLogsApi(inquiryNumber, { options, queries });

  return (
    <>
      <DataTable columns={systemLogsColumns} data={inquiryLogsData?.data} />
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
          <Pagination totalPages={inquiryLogsData?.pagination?.total_page || 0} />
        </Suspense>
      </div>
    </>
  );
}
