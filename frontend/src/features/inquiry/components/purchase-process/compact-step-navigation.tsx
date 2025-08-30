'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { STEP_NAMES_PERSIAN } from '../../constants';
import { Button } from '@/shared/components/ui/button';
import { IStepGroup } from '../../types/purchase-process.schema';
import { CompactProgressOverview } from './compact-progress-overview';

interface CompactStepNavigationProps {
  purchaseData: IStepGroup[];
  currentStep: number;
  goToStep: (step: number) => void;
  onGoToNextStep: () => void;
  onGoToPreviousStep: () => void;
}

export function CompactStepNavigation({
  purchaseData,
  currentStep,
  goToStep,
  onGoToNextStep,
  onGoToPreviousStep,
}: CompactStepNavigationProps) {
  const canGoBack = currentStep > 0;

  const canGoForward = currentStep < purchaseData.length - 1;

  const getStepStatus = (stepNumber: number) => {
    const isCompleted = purchaseData
      .find((step) => step.step === stepNumber)
      ?.data.every((stepData) => stepData.is_complete === 'true');
    if (isCompleted) return 'completed';
    if (currentStep === stepNumber) return 'active';
    return 'pending';
  };

  const currentStepName =
    STEP_NAMES_PERSIAN[currentStep as keyof typeof STEP_NAMES_PERSIAN] || 'نامشخص';

  return (
    <div className="px-3 py-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-bold persian-text">فرایند خرید</h2>
      </div>
      <div className="flex justify-between mb-3">
        <Button
          variant="outline"
          size="sm"
          onClick={onGoToPreviousStep}
          disabled={!canGoBack}
          className="persian-text h-8 px-3 bg-transparent">
          <ChevronRight className="h-3 w-3 ml-1" />
          قبلی
        </Button>

        <div className="text-center">
          <div className="persian-text font-medium text-sm">{currentStepName}</div>
          <div className="text-xs text-gray-600 persian-text">
            {currentStep} از {purchaseData.length}
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onGoToNextStep}
          disabled={!canGoForward}
          className="persian-text h-8 px-3 bg-transparent">
          بعدی
          <ChevronLeft className="h-3 w-3 mr-1" />
        </Button>
      </div>

      <div>
        <div className="flex justify-center space-x-1 space-x-reverse">
          {purchaseData.map((step, index) => {
            const stepNumber = step.step;
            const status = getStepStatus(stepNumber);

            return (
              <Button
                key={index}
                variant={status === 'active' ? 'default' : 'outline'}
                size="sm"
                onClick={() => goToStep(stepNumber)}
                className={`
                  persian-text text-xs h-8 w-10 p-0
                  ${
                    status === 'completed'
                      ? 'bg-green-100 text-green-700 hover:bg-green-200 border-green-300'
                      : ''
                  }
                `}>
                {stepNumber}
              </Button>
            );
          })}
        </div>
        <CompactProgressOverview purchaseData={purchaseData} />
      </div>
    </div>
  );
}
