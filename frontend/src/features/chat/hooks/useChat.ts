import { QUERY_KEYS } from "@/shared/lib/tanstack-query/QueryKeys";
import {
  createGroupApi,
  deleteChatApi,
  deleteMessageApi,
  getAllChatsApi,
  GetAllChatsResult,
  getAllUsersApi,
  getChatDetailsApi,
  getMessagesApi,
  inviteUsersToGroupApi,
  removeUserFromGroupApi,
  sendChatMessageApi,
  updateGroupNameApi,
} from "@/features/chat/services/chat.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useGetAllChats = () => {
  const { data, isFetching } = useQuery({
    queryKey: [QUERY_KEYS.GET_ALL_CHATS],
    queryFn: getAllChatsApi,
    refetchOnWindowFocus: false,
    initialData: {
      groupsChats: [],
      privateChats: [],
    },
  });

  return { data, isFetching };
};

export const useDeleteChat = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async ({
      chatId,
      type,
    }: {
      chatId: string | number;
      type: "group" | "private";
    }) => {
      return deleteChatApi(chatId, type);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ALL_CHATS] }),
  });

  return { mutateAsync, isPending };
};

export const useDeleteMessage = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: deleteMessageApi,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ALL_MESSAGES] }),
  });

  return { mutateAsync, isPending };
};

export const useCreateGroup = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: createGroupApi,
    onSuccess: ({ group }) => {
      queryClient.setQueryData<GetAllChatsResult>([QUERY_KEYS.GET_ALL_CHATS], old => {
        if (!old) return { groupsChats: [group], privateChats: [] };

        return {
          groupsChats: [group, ...old.groupsChats],
          privateChats: old.privateChats,
        };
      });
    },
  });

  return { mutateAsync, isPending };
};

export const useInviteUsersToGroup = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: inviteUsersToGroupApi,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ALL_CHATS] }),
  });

  return { mutateAsync, isPending };
};

export const useSendMessage = (chatId: string | number, chatType: "group" | "private") => {
  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationFn: sendChatMessageApi,
    onSuccess: ({ message }) => {
      queryClient.setQueryData([QUERY_KEYS.GET_ALL_MESSAGES, chatId, chatType], (old: [] = []) => [
        ...old,
        message,
      ]);
    },
  });

  return { mutateAsync, isPending };
};

export const useGetChatDetails = (
  chatId: string | number,
  chatType: "group" | "private",
  enabled: boolean = true
) => {
  const { data, isLoading, error } = useQuery({
    queryKey: [QUERY_KEYS.GET_ALL_CHATS, chatId, chatType],
    queryFn: () => getChatDetailsApi(chatId, chatType),
    enabled: !!chatId || enabled,
  });

  return { data, isLoading, error };
};

export const useGetMessages = (chatId: string | number, chatType: "group" | "private") => {
  const { data, isLoading, error } = useQuery({
    queryKey: [QUERY_KEYS.GET_ALL_MESSAGES, chatId, chatType],
    queryFn: () => getMessagesApi(chatId, chatType),
    enabled: !!chatId,
    refetchInterval: 5000, // Poll for new messages every 5 seconds
  });

  return { data, isLoading, error };
};

export const useRemoveUserFromGroup = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: removeUserFromGroupApi,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ALL_CHATS] }),
  });

  return { mutateAsync, isPending };
};

export const useUpdateGroupName = () => {
  const queryClient = useQueryClient();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: updateGroupNameApi,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ALL_CHATS] }),
  });

  return { mutateAsync, isPending };
};

export const useGetAllUsers = ({ enabled }: { enabled: boolean }) => {
  const { data, isLoading } = useQuery({
    queryKey: [QUERY_KEYS.GET_ALL_USERS_TO_INVITE],
    queryFn: getAllUsersApi,
    enabled: enabled,
  });

  return { data, isLoading };
};
