'use client';

import { useGetAllCompanies } from '@/features/company/hooks/useCompany';
import { Combobox } from '@/shared/components/ui/combobox';
import { useRouter, useSearchParams } from 'next/navigation';
import { QueryKeysToDelete } from '../constants';

export default function CompanySelector() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { transformedCompanies: companies = [] } = useGetAllCompanies();

  const selectedCompany = searchParams.get('company_id');

  const handleChange = (value: string | number) => {
    const params = new URLSearchParams(searchParams.toString());

    QueryKeysToDelete.forEach((key) => params.delete(key));

    if (value) {
      params.set('company_id', `${value}`);
    } else {
      params.delete('company_id');
    }

    router.push(`?${params.toString()}`);
  };

  return (
    <Combobox
      options={companies}
      placeholder="براساس شرکت"
      value={selectedCompany || ''}
      onChange={handleChange}
    />
  );
}
