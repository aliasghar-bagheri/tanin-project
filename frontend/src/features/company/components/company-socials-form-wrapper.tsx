"use client";

import CompanySocialsLinkForm from "./company-socials-link-form";
import {
  useCreateCompanySocialMedia,
  useDeleteCompanySocial,
  useGetCompanySocialMedia,
} from "../hooks/useCompany";
import { T_CompanySocialsFormData } from "../types";
import { toast } from "sonner";
import { handleError } from "@/shared/lib/utils";

interface I_CompanySocialsFormWrapperProps {
  companyId: string | number;
}

export default function CompanySocialsFormWrapper({ companyId }: I_CompanySocialsFormWrapperProps) {
  const { data, isPending } = useGetCompanySocialMedia(companyId);

  const { mutateAsync: createCompanySocial, isPending: isCreating } = useCreateCompanySocialMedia();

  const { mutateAsync: deleteCompanySocial, isPending: isDeleting } = useDeleteCompanySocial();

  const onCreate = async (values: T_CompanySocialsFormData) => {
    try {
      const { message } = await createCompanySocial({ ...values, company_id: companyId });
      toast.success(message);
    } catch (error: unknown) {
      const errorMsg = handleError(error);
      toast.error(errorMsg);
    }
  };

  const onDelete = async (socialId: string | number) => {
    try {
      await deleteCompanySocial(socialId);
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };

  return (
    <CompanySocialsLinkForm
      companyId={companyId}
      data={data || []}
      isFetching={isPending}
      create={{
        createSocialFn: onCreate,
        isSubmitting: isCreating,
      }}
      delete={{
        deleteSocialFn: onDelete,
        isDeleting: isDeleting,
      }}
    />
  );
}
