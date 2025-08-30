import InquiriesListHeader from './inquiries-list-header';
import { Suspense } from 'react';
import InquiriesListTable from './inquiries-list-table';
import ContainerSection from '@/shared/components/ui/container-section';
import { SkeletonTable } from '@/shared/components/ui/skeleton';

export default function InquiriesList({ queries }: { queries: string }) {
  return (
    <ContainerSection className="space-y-5">
      <InquiriesListHeader />
      <Suspense fallback={<SkeletonTable />} key={queries}>
        <InquiriesListTable queries={queries} />
      </Suspense>
    </ContainerSection>
  );
}
