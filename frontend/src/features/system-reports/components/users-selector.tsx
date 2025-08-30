'use client';

import { Combobox } from '@/shared/components/ui/combobox';
import { useRouter, useSearchParams } from 'next/navigation';
import { useGetAllUsers } from '../hooks/use-system-reports';
import { QueryKeysToDelete } from '../constants';

export default function UserSelector() {
  const searchParams = useSearchParams();

  const router = useRouter();

  const { transformedUsers: users, isPending } = useGetAllUsers();

  const userId = searchParams.get('user_id') || '';

  const handleChange = (value: string | number) => {
    const params = new URLSearchParams(searchParams);

    QueryKeysToDelete.forEach((key) => params.delete(key));

    if (value) {
      params.set('user_id', value.toString());
    }

    router.push(`?${params.toString()}`);
  };

  return (
    <Combobox
      options={users}
      disabled={isPending}
      value={userId}
      onChange={handleChange}
      placeholder="براساس کاربر"
    />
  );
}
