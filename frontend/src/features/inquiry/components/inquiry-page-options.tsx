"use client";

import { Button } from "@/shared/components/ui/button";
import { useAuth } from "@/features/auth/context/auth-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import Link from "next/link";

export default function InquiryPageOptions() {
  const { user } = useAuth();

  const isAccess = ["general_manager", "business_manager", "inquiry_expert"];

  if (!isAccess.includes(user?.roles || "")) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button>گزینه ها</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem asChild>
          <Link href="/inquiries/brand">برند ها</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/inquiries/create">ایجاد استعلام</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/inquiries/categories">دسته بندی استعلام</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
