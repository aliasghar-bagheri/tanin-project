import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getTaxApi, taxUpdateApi } from '../services/tax.service';
import { QUERY_KEYS } from '@/shared/lib/tanstack-query/QueryKeys';

// --------------------- Edit tax ---------------------
export const useTaxUpdate = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: taxUpdateApi,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_TAX],
      }),
  });

  return { mutateAsync, isPending };
};

// --------------------- Get tax ---------------------
export const useGetTax = ({ enabled }: { enabled?: boolean }) => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_TAX],
    queryFn: getTaxApi,
    select: (data) => (data === null ? { amount: 0 } : { amount: data.amount }),
    staleTime: Infinity,
    enabled,
  });

  return { data, isPending };
};
