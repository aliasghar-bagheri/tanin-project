'use client';

import { Button } from '@/shared/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { EditIcon, EllipsisVerticalIcon, LogsIcon } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/features/auth/context/auth-context';
import DeleteInquiry from './delete-inquiry';

interface IInquiryTableActionsProps {
  inquiryId: number;
  inquiryNumber: string;
}

export default function InquiryTableActions({
  inquiryId,
  inquiryNumber,
}: IInquiryTableActionsProps) {
  const { user } = useAuth();

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <EllipsisVerticalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {user?.roles === 'general_manager' && (
          <Link href={`/inquiries/${inquiryNumber}/logs`}>
            <DropdownMenuItem className="cursor-pointer">
              <LogsIcon />
              لاگ ها
            </DropdownMenuItem>
          </Link>
        )}
        <Link href={`/inquiries/edit/${inquiryId}`}>
          <DropdownMenuItem className="cursor-pointer">
            <EditIcon />
            ویرایش
          </DropdownMenuItem>
        </Link>
        {user?.roles === 'general_manager' && (
          <DropdownMenuItem>
            <DeleteInquiry inquiryId={inquiryId} inquiryNumber={inquiryNumber} />
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
