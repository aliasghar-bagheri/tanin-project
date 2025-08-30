'use client';

import { Combobox } from '@/shared/components/ui/combobox';
import { useRouter, useSearchParams } from 'next/navigation';
import { useGetAllTechnicalCode } from '../hooks/use-system-reports';
import { QueryKeysToDelete } from '../constants';

export default function ProductTechnicalCodeSelector() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const productTechnicalCodeParams = searchParams.get('technical_id') || '';

  const { transformedTechnicalCodes: technicalCodes, isPending } = useGetAllTechnicalCode();

  const handleChange = (value: string | number) => {
    const params = new URLSearchParams(searchParams.toString());

    QueryKeysToDelete.forEach((key) => params.delete(key));

    if (value) {
      params.set('technical_id', value.toString());
    } else {
      params.delete('technical_id');
    }

    router.push(`?${params.toString()}`);
  };

  return (
    <Combobox
      options={technicalCodes}
      value={productTechnicalCodeParams}
      onChange={handleChange}
      placeholder={isPending ? 'درحال دریافت اطلاعات' : 'براساس کد فنی کالا'}
    />
  );
}
