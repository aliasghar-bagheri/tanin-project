'use client';

import { Button } from '@/shared/components/ui/button';
import { useRouter, useSearchParams } from 'next/navigation';
import { QueryKeysToDelete } from '../constants';

export default function InquirySelector() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleChange = () => {
    const params = new URLSearchParams(searchParams.toString());

    QueryKeysToDelete.forEach((key) => params.delete(key));
    console.log(params.toString());

    router.push(`?${params.toString()}`);
  };
  return <Button onClick={handleChange}>گزارش تمامی استعلامات</Button>;
}
