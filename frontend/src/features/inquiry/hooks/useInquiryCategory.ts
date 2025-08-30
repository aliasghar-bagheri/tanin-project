import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createInquiryCategoryApi,
  deleteInquiryCategoryApi,
  getAllInquiryCategoriesApi,
  updateInquiryCategoryApi,
} from '../services/inquiry-category.service';
import { QUERY_KEYS } from '@/shared/lib/tanstack-query/QueryKeys';

// --------------------- Get all inquiry category ---------------------
export const useGetAllInquiryCategory = () => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_ALL_INQUIRY_CATEGORY],
    queryFn: async () => await getAllInquiryCategoriesApi(),
  });

  const transformedInquiryCategories =
    data?.categories && data.categories.length > 0
      ? data.categories
          .filter((category) => category.status === 'active')
          .map((category) => ({
            value: `${category.id}`,
            label: category.name,
          }))
      : [];

  return {
    data,
    transformedInquiryCategories,
    isPending,
  };
};

// --------------------- Create inquiry category ---------------------
export const useCreateInquiryCategory = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: createInquiryCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_SYSTEM_REPORTS],
      });
    },
  });

  return { mutateAsync, isPending };
};

// --------------------- Update inquiry category ---------------------
export const useUpdateInquiryCategory = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateInquiryCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_SYSTEM_REPORTS],
      });
    },
  });

  return { mutateAsync, isPending };
};

// --------------------- Delete inquiry category ---------------------
export const useDeleteInquiryCategory = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteInquiryCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_SYSTEM_REPORTS],
      });
    },
  });

  return { mutateAsync, isPending };
};
