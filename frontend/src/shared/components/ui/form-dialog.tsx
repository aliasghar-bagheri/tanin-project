import { ReactNode } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog';

interface I_FormDialogProps {
  open: boolean;
  onOpen: (value: boolean) => void;
  form: ReactNode;
  trigger?: ReactNode;
  title: string;
  description?: string;
}

export default function FormDialog({
  open,
  onOpen,
  form,
  description,
  title,
  trigger,
}: I_FormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center">{title}</DialogTitle>
          {description && (
            <DialogDescription className="text-center">{description}</DialogDescription>
          )}
        </DialogHeader>
        {form}
      </DialogContent>
    </Dialog>
  );
}
