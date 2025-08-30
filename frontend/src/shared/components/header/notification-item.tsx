import NotificationSeen from "@/features/notification/components/notification-seen";
import { I_Notification } from "@/features/notification/types/notification";
import { toLocalDateString } from "@/shared/lib/utils";

export default function NotificationItem({ notification }: { notification: I_Notification }) {
  return (
    <div className="flex flex-col gapy-3">
      <div className="flex items-start">
        {!notification.seen && <div className="p-1 bg-primary rounded-full ml-1" />}
        <p className="text-sm font-medium text-gray-900">{notification.description}</p>
      </div>
      <div className="flex justify-between mt-2">
        <NotificationSeen notification={notification} />
        <p className="font-normal text-gray-500">
          {toLocalDateString(notification.created_at, { hour: "2-digit", minute: "2-digit" })}
        </p>
      </div>
    </div>
  );
}
