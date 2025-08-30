import { QUERY_KEYS } from '@/shared/lib/tanstack-query/QueryKeys';
import {
  createNewInquiryApi,
  deleteInquiryApi,
  editInquiryApi,
  editInquiryStatusApi,
  getUserAccessInquiryApi,
} from '@/features/inquiry/services/inquiry.service';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

// --------------------- Create new inquiry ---------------------
export const useGetUserAccessInquiry = ({
  inquiryId,
  enabled,
}: {
  inquiryId: string | number;
  enabled: boolean;
}) => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_USERS_INQUIRY, inquiryId],
    queryFn: async () => await getUserAccessInquiryApi(inquiryId),
    enabled: enabled,
  });

  return { data, isPending };
};

// --------------------- Create new inquiry ---------------------
export const useCreateNewInquiry = () => {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: createNewInquiryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_SYSTEM_REPORTS],
      });
    },
  });

  return { mutateAsync, isPending };
};

// --------------------- Edit a inquiry ---------------------
export const useEditInquiry = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: editInquiryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_SYSTEM_REPORTS],
      });
    },
  });

  return { mutateAsync, isPending };
};
// --------------------- Edit inquiry status ---------------------
export const useEditInquiryStatus = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: editInquiryStatusApi,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_SYSTEM_REPORTS, QUERY_KEYS.GET_SYSTEM_REPORTS],
      }),
  });

  return { mutateAsync, isPending };
};

// --------------------- Delete a inquiry ---------------------
export const useDeleteInquiry = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteInquiryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_SYSTEM_REPORTS],
      });
    },
  });

  return { mutateAsync, isPending };
};
