'use client';

import { handleError } from '@/shared/lib/utils';
import { TrashIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import { toast } from 'sonner';
import { useDeletSubAnswerComment } from '../../inquiry/hooks/useComment';
import DeleteAlertDialog from '@/shared/components/ui/delete-alert-dialog';

export default function DeleteAnswerComment({ answerId }: { answerId: string | number }) {
  const { mutateAsync: deleteAnswerComment, isPending: isDeleting } = useDeletSubAnswerComment();
  const [open, setOpen] = useState(false);

  const router = useRouter();

  const handleDeleteAnswer = async (answerId: number | string) => {
    try {
      const { message } = await deleteAnswerComment({ answerId });
      toast.success(message);
      router.refresh();
      setOpen(false);
    } catch (error: unknown) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
    }
  };

  const handleOpen = useCallback((value: boolean) => {
    setOpen(value);
  }, []);

  return (
    <DeleteAlertDialog
      trigger={
        <>
          <TrashIcon />
          حذف
        </>
      }
      onConfirm={() => handleDeleteAnswer(answerId)}
      title="حذف نظر"
      open={open}
      onOpen={handleOpen}
      description="آیا از انجام عملیات اطمینان دارید؟"
      isDeleting={isDeleting}
    />
    // <AlertDialog open={open} onOpenChange={() => setOpen(true)}>
    //   <AlertDialogTrigger
    //     className="flex items-center gap-x-2"
    //     onClick={event => event.stopPropagation()}
    //   >

    //   </AlertDialogTrigger>
    //   <AlertDialogContent>
    //     <AlertDialogHeader>
    //       <AlertDialogTitle className="flex flex-col items-center gap-y-7 text-2xl font-medium">
    //         <TrashIcon className="text-destructive size-16 stroke-1 mx-auto" />
    //         حذف نظر
    //       </AlertDialogTitle>
    //       <AlertDialogDescription className="py-2 text-center">
    //         آیا از انجام عملیات اطمینان دارید؟
    //       </AlertDialogDescription>
    //     </AlertDialogHeader>
    //     <AlertDialogFooter className="flex items-center gap-x-2 w-8/12 mx-auto">
    //       <AlertDialogCancel className="flex-1">انصراف</AlertDialogCancel>
    //       <Button
    //         onClick={event => {
    //           event.preventDefault();
    //           handleDeleteAnswer(answerId);
    //         }}
    //         disabled={isDeleting}
    //         variant="destructive"
    //         className="flex-1"
    //       >
    //         {isDeleting && <LoaderIcon className="animate-spin" />}
    //         حذف
    //       </Button>
    //     </AlertDialogFooter>
    //   </AlertDialogContent>
    // </AlertDialog>
  );
}
