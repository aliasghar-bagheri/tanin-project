"use client";

import { Button } from "@/shared/components/ui/button";
import { handleError } from "@/shared/lib/utils";
import { LoaderIcon, TrashIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useDeleteProformaInvoice } from "../hooks/useProformaInvoice";

export default function DeleteProformaInvoice({ invoiceId }: { invoiceId: string | number }) {
  const { mutateAsync: deleteProformaInvoice, isPending: isDeleting } = useDeleteProformaInvoice();

  const router = useRouter();

  const handleDeleteInvoice = async (invoiceId: string | number) => {
    try {
      const { message } = await deleteProformaInvoice({ invoiceId });

      toast.success(message);
      router.refresh();
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };

  return (
    <Button
      disabled={isDeleting}
      onClick={() => handleDeleteInvoice(invoiceId)}
      variant="destructive"
      size="icon"
    >
      {isDeleting ? <LoaderIcon className="animate-spin" /> : <TrashIcon />}
    </Button>
  );
}
