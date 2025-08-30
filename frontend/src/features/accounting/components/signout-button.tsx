'use client';

import { useAuth } from '@/features/auth/context/auth-context';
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
import { CircleAlertIcon, LoaderIcon } from 'lucide-react';
import { Dispatch, memo, ReactNode, SetStateAction } from 'react';

interface ISingoutButtonProps {
  open?: boolean;
  onOpen?: Dispatch<SetStateAction<boolean>>;
  trigger?: ReactNode;
}

const SingoutButton = ({ open, onOpen, trigger }: ISingoutButtonProps) => {
  const { signOut, isPending } = useAuth();

  return (
    <AlertDialog open={open} onOpenChange={onOpen}>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex flex-col items-center gap-y-7 text-2xl font-medium">
            <CircleAlertIcon className="text-destructive size-16 stroke-1 mx-auto" />
            خروج از حساب
          </AlertDialogTitle>
          <AlertDialogDescription className="py-2 text-center">
            آیا از خروج حساب خود اطمینان دارید؟
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex items-center gap-x-2 w-8/12 mx-auto">
          <AlertDialogCancel className="flex-1">انصراف</AlertDialogCancel>
          <Button
            onClick={(event) => {
              event.preventDefault();
              signOut();
            }}
            disabled={isPending}
            variant="destructive"
            className="flex-1">
            {isPending && <LoaderIcon className="animate-spin" />}
            خروج
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default memo(SingoutButton);
