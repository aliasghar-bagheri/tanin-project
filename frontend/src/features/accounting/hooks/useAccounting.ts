import { useMutation } from "@tanstack/react-query";
import {
  createAccountingForm,
  deleteAccountingCommentApi,
  editAccountingFormApi,
} from "../services/accounting.service";

// --------------------- Edit accounting form ---------------------
export const useEditAccountingForm = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: editAccountingFormApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Delete accounting comment ---------------------
export const useDeleteAccountingComment = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteAccountingCommentApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Create new accounting form ---------------------
export const useCreateAccountingForm = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: createAccountingForm,
  });

  return { mutateAsync, isPending };
};
