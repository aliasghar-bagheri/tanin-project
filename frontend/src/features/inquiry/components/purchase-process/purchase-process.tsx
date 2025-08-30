'use client';

import { usePurchaseProcessSteps } from '../../hooks/usePurchaseProcess';
import SpinnerMini from '@/shared/components/ui/spinner-mini';
import CreatePurchaseProcess from './create-purchase-process';
import { CompactStepNavigation } from './compact-step-navigation';
import { AccordionStepView } from './accordion-step-view';
import { Card, CardContent } from '@/shared/components/ui/card';

interface PurchaseProcessProps {
  inquiryId: string;
}

export function PurchaseProcess({ inquiryId }: PurchaseProcessProps) {
  const {
    groupSteps,
    isPending,
    error,
    currentStep,
    currentStepData,
    goToStep,
    nextStep,
    prevStep,
  } = usePurchaseProcessSteps(inquiryId);

  if (isPending) {
    return <SpinnerMini />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 persian-text">خطا در بارگذاری اطلاعات فرآیند خرید</p>
      </div>
    );
  }

  if (!isPending && (!groupSteps || !groupSteps.length) && !error) {
    return <CreatePurchaseProcess inquiryId={inquiryId} />;
  }

  return (
    <Card className="space-y-6" dir="rtl">
      <CardContent>
        <CompactStepNavigation
          purchaseData={groupSteps}
          currentStep={currentStep}
          goToStep={goToStep}
          onGoToNextStep={nextStep}
          onGoToPreviousStep={prevStep}
        />

        <AccordionStepView
          purchaseData={groupSteps}
          currentStepData={currentStepData}
          currentStep={currentStep}
        />
      </CardContent>
    </Card>
  );
}
