'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { Button } from '@/shared/components/ui/button';
import { EllipsisIcon, PencilIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import DeleteAccountingComment from '@/features/inquiry-product/components/delete-accounting-comment';

export default function AccountingCommentOptions({ commentId }: { commentId: string | number }) {
  const pathname = usePathname();

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <EllipsisIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <Link href={`${pathname}/accounting/${commentId}/edit`}>
          <DropdownMenuItem>
            <PencilIcon />
            ویرایش
          </DropdownMenuItem>
        </Link>
        <DropdownMenuItem>
          <DeleteAccountingComment accountingId={commentId} />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
