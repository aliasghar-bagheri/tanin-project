'use client';

import { useAuth } from '@/features/auth/context/auth-context';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select';
import { toast } from 'sonner';

import { InquiryStatus } from '@/shared/types';
import { useEditInquiryStatus } from '../hooks/useInquiry';
import { handleError, toPersianInquiryStatus } from '@/shared/lib/utils';
import { INQUIRY_STATUS_OPTIONS } from '@/shared/constants';
import { Badge } from '@/shared/components/ui/badge';

interface IInquryStatusChanger {
  inquiryId: number;
  status: InquiryStatus;
}

export default function InquiryStatusChanger({ inquiryId, status }: IInquryStatusChanger) {
  const { user, isPending } = useAuth();

  const { mutateAsync: editInquiryStatus, isPending: isEditing } = useEditInquiryStatus();

  const handleStatusChange = async (value: InquiryStatus) => {
    try {
      const { message } = await editInquiryStatus({ inquiryId: inquiryId, statusValue: value });
      toast.success(message);
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };
  return (
    <>
      {isPending && <div className="rounded-xl h-6 w-20 bg-gray-300 animate-pulse" />}
      {user ? (
        user.roles === 'general_manager' || user.roles === 'business_manager' ? (
          <Select disabled={isEditing} defaultValue={status} onValueChange={handleStatusChange}>
            <SelectTrigger className="max-w-40">
              <SelectValue placeholder="وضعیت استعلام" />
            </SelectTrigger>
            <SelectContent>
              {INQUIRY_STATUS_OPTIONS.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : (
          <Badge
            variant={
              status === InquiryStatus.purchased
                ? 'success'
                : status === InquiryStatus.under_review
                ? 'warning'
                : status === InquiryStatus.confirmed
                ? 'secondary'
                : 'destructive'
            }>
            {toPersianInquiryStatus(status)}
          </Badge>
        )
      ) : null}
    </>
  );
}
