import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { ReactNode } from "react";

interface ReviewAttachmentsProps {
  label?: string;
  title?: string;
  children?: ReactNode;
}

export default function ReviewAttachments({
  label = "مشاهده پیوست",
  title = "پیوست ها",
  children,
}: ReviewAttachmentsProps) {
  return (
    <Dialog>
      <DialogTrigger className="m-2 text-primary">{label}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="mx-auto">{title}</DialogTitle>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}
