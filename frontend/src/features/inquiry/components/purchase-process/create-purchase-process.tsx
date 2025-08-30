"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { useCreatePurchaseProcess } from "../../hooks/usePurchaseProcess";
import { toast } from "sonner";
import { handleError } from "@/shared/lib/utils";
import SubmitButton from "@/shared/components/ui/submit-button";

interface CreatePurchaseProcessProps {
  inquiryId: string;
}
export default function CreatePurchaseProcess({
  inquiryId,
}: CreatePurchaseProcessProps) {
  const { mutateAsync: createPurchaseProcess, isPending } =
    useCreatePurchaseProcess();

  const handleCreate = async (inquiryId: string) => {
    try {
      const { message } = await createPurchaseProcess(inquiryId);
      toast.success(message);
    } catch (error) {
      console.log(error);
      const message = handleError(error);
      toast.error(message);
    }
  };

  return (
    <Card className="text-center">
      <CardHeader>
        <CardTitle>فرایند خرید</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-3">برای این استعلام فرایند خرید ایجاد نشده!</p>
        <SubmitButton
          onClick={() => handleCreate(inquiryId)}
          isLoading={isPending}
        >
          ایجاد فرایند خرید
        </SubmitButton>
      </CardContent>
    </Card>
  );
}
