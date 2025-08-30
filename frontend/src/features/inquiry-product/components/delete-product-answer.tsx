'use client';

import { useState } from 'react';
import { useDeleteProductAnswer } from '../hooks/useInquiryProduct';
import { toast } from 'sonner';
import { handleError } from '@/shared/lib/utils';
import { useRouter } from 'next/navigation';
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
import { LoaderIcon, TrashIcon } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';

interface IDeleteProductAnswerProps {
  answerId: number;
}

export default function DeleteProductAnswer({ answerId }: IDeleteProductAnswerProps) {
  const [open, setOpen] = useState(false);

  const { mutateAsync: deleteProductAnswer, isPending: isDeleting } = useDeleteProductAnswer();

  const router = useRouter();

  const handleDeleteProductAnswer = async (answerId: number) => {
    try {
      const { message } = await deleteProductAnswer({ answerId });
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
            حذف کالای واحد بازرگانی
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
              handleDeleteProductAnswer(answerId);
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
