'use client';

import { useGetAllInquiryCategory } from '@/features/inquiry/hooks/useInquiryCategory';
import { Combobox } from '@/shared/components/ui/combobox';
import { useRouter, useSearchParams } from 'next/navigation';
import { QueryKeysToDelete } from '../constants';

export default function InquiryCategorySelector() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const categoryParams = searchParams.get('category_id') || '';

  const { transformedInquiryCategories: inquiryCategory, isPending } = useGetAllInquiryCategory();

  const handleChange = (value: string | number) => {
    const params = new URLSearchParams(searchParams.toString());

    QueryKeysToDelete.forEach((key) => params.delete(key));

    if (value) {
      params.set('category_id', value.toString());
    } else {
      params.delete('category_id');
    }

    router.push(`?${params.toString()}`);
  };

  return (
    <Combobox
      options={inquiryCategory}
      value={categoryParams}
      onChange={handleChange}
      disabled={isPending}
      placeholder={isPending ? 'در حال دریافت اطلاعات' : 'براساس دسته‌بندی استعلام'}
    />
  );
}
