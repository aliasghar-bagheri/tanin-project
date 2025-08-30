import { QUERY_KEYS } from '@/shared/lib/tanstack-query/QueryKeys';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  createProformaInvoiceApi,
  deleteProformaInvoiceApi,
  updateProformaInvoiceApi,
} from '../services/invoice.service';

// --------------------- Get proforma invoice ---------------------
// export const useProformaInvoice = (
//   tenderId: string | number,
//   { enabled }: { enabled: boolean }
// ) => {
//   const { data, isLoading, error } = useQuery({
//     queryKey: [QUERY_KEYS.PROFORMA_INVOICE, tenderId],
//     queryFn: () => getProformaInvoiceApi({ inquiry_id: tenderId }),
//     enabled,
//   });

//   return { data, isLoading, error };
// };

// --------------------- Create new proforma invoice ---------------------
export const useCreateProformaInvoice = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: createProformaInvoiceApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Update proforma invoice ---------------------
export const useUpdateProformaInvoice = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateProformaInvoiceApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Delete proforma invoice ---------------------
export const useDeleteProformaInvoice = () => {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteProformaInvoiceApi,
    onSuccess(_, variables) {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.PROFORMA_INVOICE, variables.invoiceId],
      });
    },
  });

  return { mutateAsync, isPending };
};
