import SystemReportsHeader from './system-reports-header';
import SystemReportsChart from './system-reports-chart-wrapper';

export default function SystemReports() {
  return (
    <div className="space-y-3 container mx-auto">
      <SystemReportsHeader />
      <div className="h-[400px] w-full bg-white p-7 rounded-xl">
        <SystemReportsChart />
      </div>
    </div>
  );
}
