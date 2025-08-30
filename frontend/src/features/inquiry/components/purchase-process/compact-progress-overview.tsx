import { Progress } from '@/shared/components/ui/progress';
import { IStepGroup } from '../../types/purchase-process.schema';

interface CompactProgressOverviewProps {
  purchaseData: IStepGroup[];
}

export function CompactProgressOverview({ purchaseData }: CompactProgressOverviewProps) {
  const totalSteps = purchaseData.reduce((acc, step) => acc + step.data.length, 0) ?? 5;
  const completedSteps =
    purchaseData.reduce(
      (acc, step) => acc + step.data.filter((stepData) => stepData.is_complete === 'true').length,
      0
    ) ?? 0;
  const progressPercentage = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  return (
    <div className="space-y-2 p-4">
      <div className="flex items-center justify-between text-sm">
        <span className="persian-text">پیشرفت کلی</span>
        <span className="font-medium persian-text">{progressPercentage}%</span>
      </div>
      <Progress value={progressPercentage} className="h-2" />

      <div className="flex justify-between text-xs text-gray-600 persian-text">
        <span>{completedSteps} تکمیل شده</span>
        <span>{totalSteps} کل مراحل</span>
      </div>
    </div>
  );
}
