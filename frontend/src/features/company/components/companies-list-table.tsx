import { DataTable } from '@/shared/components/ui/data-table';
import Pagination from '@/shared/components/ui/pagination';
import { setCookieOnReq } from '@/shared/lib/utils';
import { cookies } from 'next/headers';
import { getAllCompaniesApi } from '../services/company.service';
import LimitSelector from '@/shared/components/ui/limit-selector';
import { tableColumnAllCompanies } from './columns';

export default async function CompaniesListTable({ queries }: { queries: string }) {
  const cookie = await cookies();

  const options = setCookieOnReq(cookie);
  const data = await getAllCompaniesApi({ options, queries });

  return (
    <div className="space-y-3">
      <DataTable columns={tableColumnAllCompanies} data={data?.companies} />
      <div className="flex justify-between">
        <LimitSelector name="limit" />
        <Pagination totalPages={data?.pagination.total_pages || 0} />
      </div>
    </div>
  );
}
