import SystemReports from '@/features/system-reports/components/system-reports';
import BackButton from '@/shared/components/ui/back-button';
import ContainerSection from '@/shared/components/ui/container-section';
import { Suspense } from 'react';

export default function SystemReportsPage() {
  return (
    <ContainerSection className="space-y-5">
      <BackButton />

      <div className="space-y-5">
        <h1 className="text-2xl font-semibold">گزارشات سیستم</h1>
        <Suspense>
          <SystemReports />
        </Suspense>
      </div>
    </ContainerSection>
  );
}
