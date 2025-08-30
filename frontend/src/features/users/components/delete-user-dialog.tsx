'use client';

import { useDeleteUser } from '@/features/auth/hooks/useAuth';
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
import { handleError } from '@/shared/lib/utils';
import { IUser } from '@/shared/types';
import { LoaderIcon, TrashIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

export default function DeleteUserDialog({ user }: { user: IUser }) {
  const { mutateAsync: deleteUser, isPending: isDeleting } = useDeleteUser();
  const [open, setOpen] = useState(false);

  const router = useRouter();

  const handleDeleteUser = async (userId: number | string) => {
    try {
      const { message } = await deleteUser(userId);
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
        className="flex items-center gap-x-2"
        onClick={(event) => event.stopPropagation()}>
        <TrashIcon />
        حذف
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex flex-col items-center gap-y-7 text-2xl font-medium">
            <TrashIcon className="text-destructive size-16 stroke-1 mx-auto" />
            حذف کاربر {user.name}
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
              handleDeleteUser(user.id);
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
