"use client";

import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { EllipsisVerticalIcon, PencilIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import DeleteAnswerComment from "@/features/inquiry-product/components/delete-answer-comment";

export default function ProductCommentOptions({ commentId }: { commentId: string | number }) {
  const pathname = usePathname();

  return (
    <DropdownMenu dir="rtl">
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <EllipsisVerticalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <Link href={`${pathname}/product-answers/${commentId}/edit`}>
          <DropdownMenuItem>
            <PencilIcon />
            ویرایش
          </DropdownMenuItem>
        </Link>
        <DropdownMenuItem className="text-destructive">
          <DeleteAnswerComment answerId={commentId} />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
