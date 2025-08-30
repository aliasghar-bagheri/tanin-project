import { Button } from "@/shared/components/ui/button";
import { useRouter } from "next/navigation";
import { I_Notification } from "../types/notification";
import { useUpdateNotificationStatus } from "../hooks/useNotification";

export default function NotificationSeen({ notification }: { notification: I_Notification }) {
  const { mutateAsync: updateNotificatioStatus } = useUpdateNotificationStatus();
  const router = useRouter();

  const handleUpdateNotification = async (
    notificationId: number,
    { notificationType, inquiryId }: { notificationType: I_Notification["type"]; inquiryId: number }
  ) => {
    try {
      if (!notification.seen) {
        await updateNotificatioStatus(notificationId);
      }

      if (notificationType === "new_message") {
        router.push("/chat");
      } else {
        router.push(`/inquiries/${inquiryId}`);
      }
    } catch (error) {
      console.log("Error updating notification status:", error);
    }
  };
  return (
    <Button
      type="button"
      onClick={() =>
        handleUpdateNotification(notification.id, {
          notificationType: notification.type,
          inquiryId: notification.inquiry_id,
        })
      }
      variant="link"
      className="text-sm py-0 text-primary hover:text-primary/70"
    >
      دیدن
    </Button>
  );
}
