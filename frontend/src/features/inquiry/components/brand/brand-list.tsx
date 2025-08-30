import DataTableSkeleton from '@/shared/components/ui/data-table-skeleton';
import { Suspense } from 'react';
import { inquiryBrandColumns } from '../columns';
import InquiryBrandListHeader from './inquiry-brand-list-header';
import InquiryBrandListTable from './inquiry-brand-list-table';
import ContainerSection from '@/shared/components/ui/container-section';

export default function InquiryBrandList({ queries }: { queries: string }) {
  return (
    <ContainerSection className="space-y-5">
      <InquiryBrandListHeader />
      <Suspense fallback={<DataTableSkeleton columns={inquiryBrandColumns} />} key={queries}>
        <InquiryBrandListTable queries={queries} />
      </Suspense>
    </ContainerSection>
  );
}
