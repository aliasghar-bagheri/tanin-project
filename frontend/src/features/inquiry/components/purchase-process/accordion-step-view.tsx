'use client';

import { StepFieldList } from './step-field-list';
import { STEP_NAMES_PERSIAN } from '../../constants';
import { calculateStepProgress } from '../../utils';
import { IStepData, IStepGroup } from '../../types/purchase-process.schema';

interface AccordionStepViewProps {
  purchaseData: IStepGroup[];
  currentStepData: IStepData[];
  currentStep: number;
}

export function AccordionStepView({
  purchaseData,
  currentStepData = [],
  currentStep,
}: AccordionStepViewProps) {
  const stepName = STEP_NAMES_PERSIAN[currentStep as keyof typeof STEP_NAMES_PERSIAN] || 'نامشخص';

  const stepProgress = purchaseData
    ? calculateStepProgress(purchaseData[currentStep])
    : { completed: 0, total: 0, percentage: 0 };

  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-x-2">
          <div>
            <h3 className="text-lg font-bold ">{stepName}</h3>
            <div className="flex space-x-2 space-x-reverse mt-1"></div>
          </div>
        </div>

        {purchaseData && stepProgress.total > 0 && (
          <div className="text-center">
            <div className="text-sm font-medium ">
              {stepProgress.completed} / {stepProgress.total}
            </div>
            <div className="text-xs text-gray-500 ">آیتم تکمیل شده</div>
          </div>
        )}
      </div>

      {currentStepData.length > 0 ? (
        <StepFieldList stepNumber={currentStep} currentStepData={currentStepData} />
      ) : (
        <div className="text-center py-6 text-gray-500">
          <p className=" text-sm">اطلاعاتی برای این مرحله در دسترس نیست</p>
        </div>
      )}
    </>
  );
}
