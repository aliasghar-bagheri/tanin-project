"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@/shared/components/ui/popover";
import { BellIcon, LoaderIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useGetAllNotifications } from "@/features/notification/hooks/useNotification";
import NotificationItem from "./notification-item";
import { ScrollArea } from "../ui/scroll-area";

export default function Notifications() {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();
  const { data, isPending } = useGetAllNotifications();
  const hasNewNotifications = data?.some(notification => !notification.seen);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger className="relative">
        <BellIcon className="w-6 h-6 text-gray-600 hover:text-gray-800" />
        {hasNewNotifications && (
          <div className="size-3 absolute bottom-0 right-0 bg-primary rounded-full" />
        )}
      </PopoverTrigger>
      <PopoverContent className="space-y-3">
        <ScrollArea className="h-[300px] pl-3 space-y-3">
          {data &&
            data.length > 0 &&
            data
              .slice(0, 10)
              .map(notification => (
                <NotificationItem key={notification.id} notification={notification} />
              ))}

          {!isPending && !data && <p className="text-center text-sm">اعلانی وجود ندارد</p>}
          {isPending && <LoaderIcon className="animate-spin mx-auto size-3" />}
        </ScrollArea>
        <Link href="/notifications" className="text-sm text-primary">
          <div className="text-center w-full pt-4 pb-2">تمامی اعلان ها</div>
        </Link>
      </PopoverContent>
    </Popover>
  );
}
