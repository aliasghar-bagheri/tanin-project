import { toLocalDateString } from "@/shared/lib/utils";
import NotificationSeen from "./notification-seen";
import { I_Notification } from "../types/notification";

export default function NotificationsList({ notifications }: { notifications: I_Notification[] }) {
  return (
    <div className="w-full">
      {notifications.map(notification => (
        <div key={notification.id} className="w-full py-3 border-b last:border-b-0">
          {!notification.seen && <div className="size-2 rounded-full bg-primary" />}
          <div className="flex items-center justify-between py-2 px-4">
            <div className="text-md font-medium text-gray-800">{notification.description}</div>
            <span className="text-xs text-gray-500">
              {toLocalDateString(notification.created_at, {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>
          <div className="px-4 py-2 text-sm text-gray-700">{notification.extra_notes}</div>
          <NotificationSeen notification={notification} />
        </div>
      ))}
    </div>
  );
}
