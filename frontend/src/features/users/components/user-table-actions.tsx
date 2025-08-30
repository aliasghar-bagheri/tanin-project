'use client';

import { Button } from '@/shared/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { IUser } from '@/shared/types';
import { EditIcon, EllipsisVerticalIcon } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/features/auth/context/auth-context';
import DeleteUserDialog from '@/features/users/components/delete-user-dialog';

export default function UserTableActions({ user }: { user: IUser }) {
  const { user: authUser } = useAuth();

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <EllipsisVerticalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <Link href={`/users/${user.id}/edit`}>
          <DropdownMenuItem>
            <EditIcon />
            ویرایش
          </DropdownMenuItem>
        </Link>
        {authUser?.roles === 'general_manager' && (
          <DropdownMenuItem>
            <DeleteUserDialog user={user} />
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
