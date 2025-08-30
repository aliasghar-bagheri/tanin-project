"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { XIcon } from "lucide-react";
import { Button } from "./ui/button";

export default function FilterRemover() {
  const searchParams = useSearchParams();

  const pathname = usePathname();

  const router = useRouter();

  const handleFilterRemove = () => router.push(pathname);

  return searchParams.size ? (
    <Button onClick={handleFilterRemove} size="icon" variant="destructive" className="w-6 h-6">
      <XIcon />
    </Button>
  ) : null;
}
