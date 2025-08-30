import React, { Suspense } from 'react';
import SystemLogsListHeader from './system-logs-list-header';
import DataTableSkeleton from '@/shared/components/ui/data-table-skeleton';
import { systemLogsColumns } from './columns';
import SystemLogsListTable from './system-logs-list-table';
import ContainerSection from '@/shared/components/ui/container-section';

export default function SystemLogsList({ queries }: { queries: string }) {
  return (
    <ContainerSection className="space-y-3">
      <SystemLogsListHeader />
      <Suspense fallback={<DataTableSkeleton columns={systemLogsColumns} />} key={queries}>
        <SystemLogsListTable queries={queries} />
      </Suspense>
    </ContainerSection>
  );
}
