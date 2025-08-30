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
import CommentDialog from './comment-dialog';
import DeleteAnswerComment from './delete-answer-comment';

interface ICommentActionsMenuProps {
  commentId: number;
  inquiryId: number;
  productId: number;
  showReplyButton?: boolean;
}

export default function CommentActionsMenu({
  commentId,
  inquiryId,
  productId,
  showReplyButton = true,
}: ICommentActionsMenuProps) {
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-2">
      {showReplyButton && (
        <CommentDialog type="CREATE" answerId={productId} inquiryId={inquiryId} />
      )}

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

          <DropdownMenuItem asChild className="text-destructive focus:text-destructive">
            <div className="w-full">
              <DeleteAnswerComment answerId={commentId} />
            </div>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
