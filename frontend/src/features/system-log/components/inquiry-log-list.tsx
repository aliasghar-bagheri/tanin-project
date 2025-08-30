import DataTableSkeleton from '@/shared/components/ui/data-table-skeleton';
import { Suspense } from 'react';
import InquiryLogListTable from './inquiry-log-list-table';
import InquiryLogListHeader from './inquiry-log-list-header';
import { systemLogsColumns } from './columns';
import ContainerSection from '@/shared/components/ui/container-section';

export default function InquiryLogList({
  queries,
  inquiryId,
}: {
  queries: string;
  inquiryId: string;
}) {
  return (
    <ContainerSection className="space-y-3">
      <InquiryLogListHeader />
      <Suspense fallback={<DataTableSkeleton columns={systemLogsColumns} />} key={queries}>
        <InquiryLogListTable inquiryNumber={inquiryId} queries={queries} />
      </Suspense>
    </ContainerSection>
  );
}
