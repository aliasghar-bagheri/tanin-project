"use client";

import { toast } from "sonner";
import CompanyForm from "../form/company-form";
import { useCreateNewCompany, useEditCompany } from "../hooks/useCompany";
import { T_CompanyFormData } from "../types";
import { useRouter } from "next/navigation";
import { handleError } from "@/shared/lib/utils";

type T_CompanyFormWrapperProps =
  | {
      mode: "CREATE";
    }
  | {
      mode: "UPDATE";
      initialData: T_CompanyFormData;
      companyId: string;
    };

export default function CompanyFormWrapper(props: T_CompanyFormWrapperProps) {
  const { mutateAsync: createCompany, isPending: isCreating } = useCreateNewCompany();
  const { mutateAsync: updateCompany, isPending: isUpdating } = useEditCompany();

  const router = useRouter();

  const onSubmit = async (values: T_CompanyFormData) => {
    try {
      if (props.mode === "UPDATE") {
        const { message } = await updateCompany({
          companyData: values,
          companyId: props.companyId,
        });
        toast.success(message);
        router.push("/companies");
      } else {
        await createCompany(values);
        toast.success("شرکت با موفقیت ایجاد شد");
        router.push("/companies");
      }
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };

  if (props.mode === "CREATE") {
    return (
      <CompanyForm mode={props.mode} isSubmitting={isCreating || isUpdating} onSubmit={onSubmit} />
    );
  }

  return (
    <CompanyForm
      mode={props.mode}
      isSubmitting={isCreating || isUpdating}
      onSubmit={onSubmit}
      initialData={props.initialData}
    />
  );
}
