import DataTableSkeleton from '@/shared/components/ui/data-table-skeleton';
import { Suspense } from 'react';
import InquiryCategoriesListHeader from './inquiry-categories-list-header';
import { inquiryCategoriesColumns } from '../columns';
import InquiryCategoriesListTable from './inquiry-categories-list-table';
import ContainerSection from '@/shared/components/ui/container-section';

export default function InquiryCategoriesList({ queries }: { queries: string }) {
  return (
    <ContainerSection className="space-y-5">
      <InquiryCategoriesListHeader />
      <Suspense fallback={<DataTableSkeleton columns={inquiryCategoriesColumns} />} key={queries}>
        <InquiryCategoriesListTable queries={queries} />
      </Suspense>
    </ContainerSection>
  );
}
