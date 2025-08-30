'use client';

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/shared/components/ui/alert-dialog';
import { Button } from '@/shared/components/ui/button';
import { useDeleteInquiry } from '@/features/inquiry/hooks/useInquiry';
import { handleError } from '@/shared/lib/utils';
import { LoaderIcon, TrashIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

interface IDeleteInquiryProps {
  inquiryId: number;
  inquiryNumber: string;
}

export default function DeleteInquiry({ inquiryId, inquiryNumber }: IDeleteInquiryProps) {
  const [open, setOpen] = useState(false);

  const { mutateAsync: deleteInquiry, isPending: isDeleting } = useDeleteInquiry();

  const router = useRouter();

  const handleDeleteInquiry = async (inquiryId: number | string) => {
    try {
      const { message } = await deleteInquiry(inquiryId);
      toast.success(message);
      router.refresh();
      setOpen(false);
    } catch (error: unknown) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={() => setOpen(true)}>
      <AlertDialogTrigger
        className="flex items-center gap-x-2 w-full"
        onClick={(event) => event.stopPropagation()}>
        <TrashIcon />
        حذف
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex flex-col items-center text-xl text-center line-clamp-2 font-medium">
            <TrashIcon className="text-destructive size-16 stroke-1 mx-auto mb-5" />
            حذف مناقصه با شناسه {inquiryNumber}
          </AlertDialogTitle>
          <AlertDialogDescription className="py-2 text-center">
            آیا از انجام عملیات اطمینان دارید؟
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex items-center gap-x-2 w-8/12 mx-auto">
          <AlertDialogCancel className="flex-1">انصراف</AlertDialogCancel>
          <Button
            onClick={(event) => {
              event.preventDefault();
              handleDeleteInquiry(inquiryId);
            }}
            disabled={isDeleting}
            variant="destructive"
            className="flex-1">
            {isDeleting && <LoaderIcon className="animate-spin" />}
            حذف
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
