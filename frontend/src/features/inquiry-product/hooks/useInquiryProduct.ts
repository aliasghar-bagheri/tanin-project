import { useMutation } from '@tanstack/react-query';
import {
  createNewProductAnswerApi,
  deleteProductAnswerApi,
  editProductAnswerApi,
  editProductConfirmationApi,
} from '../services/inquiry-product.service';

// --------------------- Create a new product answer ---------------------
export const useCreateNewProductAnswer = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: createNewProductAnswerApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Edit a product answer ---------------------
export const useEditProductAnswer = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: editProductAnswerApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Delete a product answer ---------------------
export const useDeleteProductAnswer = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteProductAnswerApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Edit confirmation product ---------------------
export const useProductConfirmation = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: editProductConfirmationApi,
  });

  return { mutateAsync, isPending };
};
