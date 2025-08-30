"use client";

import { useDeleteAccountingComment } from "@/features/accounting/hooks/useAccounting";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/shared/components/ui/alert-dialog";
import { Button } from "@/shared/components/ui/button";
import { handleError } from "@/shared/lib/utils";
import { LoaderIcon, TrashIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function DeleteAccountingComment({
  accountingId,
}: {
  accountingId: string | number;
}) {
  const { mutateAsync: deleteAccountingComment, isPending: isDeleting } =
    useDeleteAccountingComment();
  const [open, setOpen] = useState(false);

  const router = useRouter();

  const handleDeleteCompany = async (accountingId: number | string) => {
    try {
      const { message } = await deleteAccountingComment({ accountingId });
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
        onClick={event => event.stopPropagation()}
      >
        <TrashIcon />
        حذف
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex flex-col items-center gap-y-7 text-2xl font-medium">
            <TrashIcon className="text-destructive size-16 stroke-1 mx-auto" />
            حذف نظر
          </AlertDialogTitle>
          <AlertDialogDescription className="py-2 text-center">
            آیا از انجام عملیات اطمینان دارید؟
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex items-center gap-x-2 w-8/12 mx-auto">
          <AlertDialogCancel className="flex-1">انصراف</AlertDialogCancel>
          <Button
            onClick={event => {
              event.preventDefault();
              handleDeleteCompany(accountingId);
            }}
            disabled={isDeleting}
            variant="destructive"
            className="flex-1"
          >
            {isDeleting && <LoaderIcon className="animate-spin" />}
            حذف
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
