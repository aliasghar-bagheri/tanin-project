'use client';

import { Button } from '@/shared/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { EditIcon, EllipsisVerticalIcon } from 'lucide-react';
import Link from 'next/link';
import DeleteCompany from './delete-company-dialog';
import { useAuth } from '@/features/auth/context/auth-context';

interface ICompanyRowActionsProps {
  id: number;
  name: string;
}

export default function CompanyRowActions({ id, name }: ICompanyRowActionsProps) {
  const { user } = useAuth();

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <EllipsisVerticalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <Link href={`/companies/${id}/edit`}>
          <DropdownMenuItem>
            <EditIcon />
            ویرایش
          </DropdownMenuItem>
        </Link>
        {user?.roles === 'general_manager' && (
          <DropdownMenuItem>
            <DeleteCompany id={id} name={name} />
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
