import { QUERY_KEYS } from '@/shared/lib/tanstack-query/QueryKeys';
import {
  createCompanySocialApi,
  createNewCompanyApi,
  deleteCompanyApi,
  deleteCompanySocialApi,
  editCompanyApi,
  getAllCompaniesApi,
  getCompanyInquiryStatus,
  getCompanySocialsApi,
  getInquiryCompanyStatus,
} from '../services/company.service';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

// --------------------- Get all company ---------------------
export const useGetAllCompanies = () => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_ALL_COMPANY],
    queryFn: async () => getAllCompaniesApi(),
  });

  const transformedCompanies =
    data && data.companies?.length
      ? data.companies.map((company) => ({ value: `${company.id}`, label: company.name }))
      : [];

  return { transformedCompanies, data, isPending };
};

// --------------------- Create new company ---------------------
export const useCreateNewCompany = () => {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: createNewCompanyApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_SYSTEM_REPORTS],
      });
    },
  });

  return { mutateAsync, isPending };
};

// --------------------- Edit company ---------------------
export const useEditCompany = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: editCompanyApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_SYSTEM_REPORTS],
      });
    },
  });

  return { mutateAsync, isPending };
};

// --------------------- Delete company ---------------------
export const useDeleteCompany = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteCompanyApi,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [QUERY_KEYS.GET_SYSTEM_REPORTS],
      });
    },
  });

  return { mutateAsync, isPending };
};

// --------------------- Socials company ---------------------
export const useInquiryCompanyStatus = (companyId: string) => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_COMPANY_INQUIRY_STATUS],
    queryFn: async () => await getInquiryCompanyStatus(companyId),
  });

  return { data, isPending };
};

// --------------------- Socials company ---------------------
export const useGetCompanySocialMedia = (companyId: string | number) => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_SOCIALS_COMPANY],
    queryFn: async () => await getCompanySocialsApi(companyId),
  });

  return { data, isPending };
};

// --------------------- Inquiry company ---------------------
export const useGetCompanyInquiryStatus = (companyId: string | number) => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_COMPANY_INQUIRY_STATUS],
    queryFn: async () => await getCompanyInquiryStatus(companyId),
  });

  return { data, isPending };
};

// --------------------- Delete company social link ---------------------
export const useDeleteCompanySocial = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteCompanySocialApi,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_SOCIALS_COMPANY] }),
  });

  return { mutateAsync, isPending };
};

// --------------------- Create company social link ---------------------
export const useCreateCompanySocialMedia = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: createCompanySocialApi,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_SOCIALS_COMPANY] }),
  });

  return { mutateAsync, isPending };
};
