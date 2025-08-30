import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getAllNotificationsApi,
  updateNotificationStatusApi,
} from "../services/notification.service";
import { QUERY_KEYS } from "@/shared/lib/tanstack-query/QueryKeys";
import { I_Notification } from "../types/notification";
export const useGetAllNotifications = () => {
  const { data, isPending } = useQuery({
    queryKey: [QUERY_KEYS.GET_ALL_NOTIFICATIONS],
    queryFn: getAllNotificationsApi,
    refetchInterval: 6000,
    staleTime: 6000,
  });

  return { data, isPending };
};

export const useUpdateNotificationStatus = () => {
  const queryClient = useQueryClient();

  const { mutateAsync } = useMutation({
    mutationFn: updateNotificationStatusApi,
    onSuccess: data => {
      if (!data) return;

      queryClient.setQueryData(
        [QUERY_KEYS.GET_ALL_NOTIFICATIONS],
        (oldData: I_Notification[] = []) =>
          oldData.map(notification => {
            if (notification.id === data.id) {
              return { ...notification, seen: 1 };
            }
            return notification;
          })
      );
    },
  });

  return { mutateAsync };
};
