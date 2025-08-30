import { useMutation, useQuery } from '@tanstack/react-query';
import {
  createInquiryBrandApi,
  deleteInquiryBrandApi,
  getAllInquiryBrandsApi,
  updateInquiryBrandApi,
} from '../services/inquiry-brand.service';
import { QUERY_KEYS } from '@/shared/lib/tanstack-query/QueryKeys';

// --------------------- Get all inquiry brand  ---------------------
export const useGetAllInquiryBrand = () => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_ALL_INQUIRY_BRAND],
    queryFn: async () => await getAllInquiryBrandsApi(),
  });

  const transformedInquiryBrands =
    data?.brands && data.brands.length > 0
      ? data.brands.map((brand) => ({ value: `${brand.id}`, label: brand.name }))
      : [];

  return { data, transformedInquiryBrands, isPending };
};

// --------------------- Create inquiry brand  ---------------------
export const useCreateInquiryBrand = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: createInquiryBrandApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Update inquiry brand  ---------------------
export const useUpdateInquiryBrand = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateInquiryBrandApi,
  });

  return { mutateAsync, isPending };
};

// --------------------- Delete inquiry brand ---------------------
export const useDeleteInquiryBrand = () => {
  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteInquiryBrandApi,
  });

  return { mutateAsync, isPending };
};
