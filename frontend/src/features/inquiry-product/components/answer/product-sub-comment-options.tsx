'use client';

import { useAuth } from '@/features/auth/context/auth-context';
import { Button } from '@/shared/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu';
import { Edit, EllipsisIcon } from 'lucide-react';
import DeleteSubComment from './delete-sub-comment';
import CommentDialog from '../comment-dialog';

export default function ProductSubCommentOptions({
  subCommentId,
  inquiryId,
  answerId,
}: {
  subCommentId: string | number;
  inquiryId: string | number;
  answerId: string | number;
}) {
  const { user } = useAuth();

  if (user?.roles !== 'general_manager' && user?.roles !== 'business_manager') return null;

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <EllipsisIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <CommentDialog
            type="UPDATE"
            inquiryId={inquiryId}
            subCommentId={subCommentId}
            answerId={answerId}
            trigger={
              <span className="flex items-center gap-2">
                <Edit />
                ویرایش
              </span>
            }
          />
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <DeleteSubComment answerId={subCommentId} />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
