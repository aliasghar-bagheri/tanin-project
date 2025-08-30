import { Suspense } from 'react';
import CompanyTableHeader from './company-table-header';
import CompaniesListTable from './companies-list-table';
import DataTableSkeleton from '@/shared/components/ui/data-table-skeleton';
import { tableColumnAllCompanies } from './columns';
import ContainerSection from '@/shared/components/ui/container-section';

export default function CompaniesList({ queries }: { queries: string }) {
  return (
    <ContainerSection className="space-y-3">
      <CompanyTableHeader />
      <Suspense fallback={<DataTableSkeleton columns={tableColumnAllCompanies} />} key={queries}>
        <CompaniesListTable queries={queries} />
      </Suspense>
    </ContainerSection>
  );
}
