'use client';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/shared/components/ui/alert-dialog';
import { Button } from '@/shared/components/ui/button';
import { useIsMobile } from '@/shared/hooks/use-is-mobile';
import { cn, handleError } from '@/shared/lib/utils';
import { Loader2Icon, Trash2Icon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useDeleteChat } from '../hooks/useChat';

interface DeleteGroupDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  groupId: string | number;
}

export default function DeleteGroupDialog({ open, setOpen, groupId }: DeleteGroupDialogProps) {
  const isMobile = useIsMobile();

  const { mutateAsync: deleteGroup, isPending: isDeleting } = useDeleteChat();

  const router = useRouter();

  const handleDeleteGroup = async (groupId: string | number) => {
    try {
      const { message } = await deleteGroup({ chatId: groupId, type: 'group' });

      toast.success(message);
      router.push('/chat');
      setOpen(false);
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="outline" className="w-full justify-start text-destructive" size="sm">
          <Trash2Icon className="h-4 w-4 mr-2" />
          حذف گروه
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className={isMobile ? 'w-[95%]' : ''}>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-right">حذف گروه ؟</AlertDialogTitle>
          <AlertDialogDescription className="text-right">
            این عمل قابل برگشت نیست. با این کار گروه و همه پیام های آن برای همیشه حذف می شود.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className={cn('grid grid-cols-2 gap-2', { 'grid-cols-1': isMobile })}>
          <AlertDialogCancel>انصراف</AlertDialogCancel>
          <AlertDialogAction
            onClick={(event) => {
              event.preventDefault();
              handleDeleteGroup(groupId);
            }}
            disabled={isDeleting}
            className="bg-destructive hover:bg-destructive/80">
            {isDeleting && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}
            حذف گروه
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
