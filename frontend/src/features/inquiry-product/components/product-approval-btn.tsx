'use client';

import { handleError } from '@/shared/lib/utils';
import { useProductConfirmation } from '../hooks/useInquiryProduct';
import { toast } from 'sonner';
import { useCallback } from 'react';
import { Badge } from '@/shared/components/ui/badge';
import { Check } from 'lucide-react';
import SubmitButton from '@/shared/components/ui/submit-button';
import { useRouter } from 'next/navigation';

interface IProductApprovalBtnProps {
  approved: boolean;
  answerId: number;
  className?: string;
}

export default function ProductApprovalBtn({ approved, answerId }: IProductApprovalBtnProps) {
  const { mutateAsync: updateConfirmation, isPending: isUpdating } = useProductConfirmation();

  const router = useRouter();

  const handleApproval = useCallback(
    async (answerId: number) => {
      try {
        const { message } = await updateConfirmation({ answerId });
        toast.success(message);
        router.refresh();
      } catch (error) {
        const message = handleError(error);
        toast.error(message);
      }
    },
    [updateConfirmation, router]
  );

  return approved ? (
    <Badge variant="success">
      <Check size={16} className="ml-2" />
      کالا تایید شده
    </Badge>
  ) : (
    <SubmitButton
      size="sm"
      variant="ghost"
      className="border border-green-900 text-green-900"
      isLoading={isUpdating}
      onClick={() => handleApproval(answerId)}>
      تایید کردن کالا
    </SubmitButton>
  );
}
