'use client';

import { Bar, BarChart, XAxis, YAxis } from 'recharts';
import { useSystemReports } from '../hooks/use-system-reports';
import SpinnerMini from '@/shared/components/ui/spinner-mini';
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/shared/components/ui/chart';

export default function SystemReportsChartWrapper() {
  const { data: chartData, isPending, error } = useSystemReports();

  if (isPending) {
    return <SpinnerMini />;
  }

  if (error) {
    return (
      <p className="text-destructive font-medium text-center translate-y-9">
        خطا در دریافت اطلاعات
      </p>
    );
  }

  const chartConfig = {
    under_review: {
      label: 'در حال بررسی',
      color: '#ebbe0c',
    },
    purchase: {
      label: 'خریداری شده',
      color: '#a4e810',
    },
    rejected: {
      label: 'رد شده',
      color: '#ff0800',
    },
  } satisfies ChartConfig;

  return (
    <ChartContainer config={chartConfig} className="w-full h-full">
      <BarChart data={chartData}>
        <ChartTooltip
          content={
            <ChartTooltipContent
              labelKey="month"
              nameKey="month"
              formatter={(value, name) => {
                const labels = {
                  under_review: 'در حال بررسی',
                  purchase: 'خریداری شده',
                  rejected: 'رد شده',
                };
                return `${labels[name as keyof typeof labels]}: ${value.toLocaleString('fa-IR')}`;
              }}
            />
          }
        />
        <ChartLegend
          content={
            <ChartLegendContent
              payload={[
                { value: 'در حال بررسی', color: '#ebbe0c' },
                { value: 'خریداری شده', color: '#a4e810' },
                { value: 'رد شده', color: '#ff0800' },
              ]}
            />
          }
        />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          tickFormatter={(value) => value}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          tickFormatter={(value) => value.toLocaleString('fa-IR')}
        />
        <Bar dataKey="under_review" fill="#ebbe0c" radius={4} />
        <Bar dataKey="purchase" fill="#a4e810" radius={4} />
        <Bar dataKey="rejected" fill="#ff0800" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
