'use client';

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTrigger,
  AlertDialogCancel,
} from '@/shared/components/ui/alert-dialog';
import { TrashIcon } from 'lucide-react';
import { ReactNode } from 'react';
import SubmitButton from './submit-button';
import { Button } from './button';

interface I_DeleteAlertDialogProps {
  open?: boolean;
  onOpen?: (value: boolean) => void;
  title: string;
  description?: string;
  trigger: ReactNode;
  onConfirm: () => void;
  confirmText?: string;
  cancelText?: string;
  isDeleting?: boolean;
}

export default function DeleteAlertDialog({
  open,
  onOpen,
  title,
  description,
  trigger,
  onConfirm,
  isDeleting,
  confirmText = 'حذف',
  cancelText = 'انصراف',
}: I_DeleteAlertDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpen}>
      <AlertDialogTrigger asChild onClick={(event) => event.stopPropagation()}>
        <Button>{trigger}</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex flex-col items-center text-xl text-center line-clamp-2 font-medium">
            <TrashIcon className="text-destructive size-16 stroke-1 mx-auto mb-5" />
            {title}
          </AlertDialogTitle>
          {description && (
            <AlertDialogDescription className="py-2 text-center">
              {description}
            </AlertDialogDescription>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter className="flex items-center gap-x-2 w-8/12 mx-auto">
          <AlertDialogCancel className="flex-1">{cancelText}</AlertDialogCancel>
          <SubmitButton
            onClick={(event) => {
              event.preventDefault();
              onConfirm();
            }}
            disabled={isDeleting}
            variant="destructive"
            isLoading={isDeleting}
            className="flex-1">
            {confirmText}
          </SubmitButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
