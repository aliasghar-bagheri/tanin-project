import { http } from "@/config/axios";
import { I_Notification } from "../types/notification";

export async function getAllNotificationsApi(): Promise<I_Notification[] | null> {
  try {
    const { data } = await http.get("/notification");

    const { my_notification } = data || {};

    return my_notification;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function updateNotificationStatusApi(
  notificationId: number
): Promise<I_Notification | null> {
  return await http
    .post("/notification/seen", { notification_id: notificationId })
    .then(({ data }) => data.data);
}
