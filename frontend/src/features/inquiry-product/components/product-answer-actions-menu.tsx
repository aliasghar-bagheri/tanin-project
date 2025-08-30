'use client';

import { Button } from '@/shared/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { Edit, MoreHorizontal } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import DeleteProductAnswer from './delete-product-answer';

interface IProductAnswerActionsMenuProps {
  commentId: number;
}

export default function ProductAnswerActionsMenu({ commentId }: IProductAnswerActionsMenuProps) {
  const pathname = usePathname();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="p-2">
          <MoreHorizontal size={16} />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-40">
        <Link href={`${pathname}/product-answers/${commentId}/edit`}>
          <DropdownMenuItem className="gap-2">
            <Edit size={14} />
            ویرایش
          </DropdownMenuItem>
        </Link>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <DeleteProductAnswer answerId={commentId} />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
