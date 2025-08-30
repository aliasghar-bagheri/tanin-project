'use client';

import { LogOut, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import Link from 'next/link';

import { useAuth } from '@/features/auth/context/auth-context';
import { toPersianUserRole } from '@/shared/lib/utils';
import SingoutButton from '@/features/accounting/components/signout-button';
import { useState } from 'react';
import TaxFormWrapper from '@/features/accounting/components/tax-form-wrapper';

export default function Profile() {
  const { user, isPending } = useAuth();
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [taxFormOpen, setTaxFormOpen] = useState(false);

  const hasAccess = user?.roles === 'general_manager';

  return (
    <>
      {isPending && <div className="h-8 w-20 rounded-full bg-gray-300 animate-pulse" />}
      {user && (
        <DropdownMenu>
          <DropdownMenuTrigger className="outline-none border rounded-full">
            <div className="flex items-end bg-gray-50 shadow rounded-full gap-x-2">
              <Avatar className="size-11 border border-gray-300">
                <AvatarImage src={user.profile} alt={user.name} className="object-cover" />
                <AvatarFallback>{user.name[0]}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-start pl-3">
                <h6 className="text-sm font-bold text-gray-600">{user.name}</h6>
                <span className="text-xs font-medium text-gray-600">
                  {toPersianUserRole(user.roles)}
                </span>
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-52">
            <DropdownMenuLabel>حساب من</DropdownMenuLabel>
            <DropdownMenuGroup>
              <Link href="/profile">
                <DropdownMenuItem>
                  <User />
                  حساب کاربری
                </DropdownMenuItem>
              </Link>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            {hasAccess && (
              <>
                <DropdownMenuLabel>تنظیمات سیستم</DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => setTaxFormOpen(true)}>
                    تغییر مالیات کل
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
              </>
            )}
            <DropdownMenuItem variant="destructive" onClick={() => setLogoutModalOpen(true)}>
              <LogOut />
              خروج
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      <SingoutButton open={logoutModalOpen} onOpen={setLogoutModalOpen} />
      <TaxFormWrapper open={taxFormOpen} setOpen={setTaxFormOpen} />
    </>
  );
}
