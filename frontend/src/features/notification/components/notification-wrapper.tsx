"use client";

import SpinnerMini from "@/shared/components/ui/spinner-mini";
import { useGetAllNotifications } from "../hooks/useNotification";
import NotificationsList from "./notification-list";

export default function NotificationWrapper() {
  const { data: notifications, isPending } = useGetAllNotifications();
  return (
    <div className="rounded-lg shadow-sm border space-y-2 p-5 bg-white">
      {notifications && notifications.length > 0 && (
        <NotificationsList notifications={notifications} />
      )}
      {!isPending && (!notifications || !notifications.length) && (
        <p className="text-center text-sm">اعلانی وجود ندارد</p>
      )}
      {isPending && <SpinnerMini />}
    </div>
  );
}
