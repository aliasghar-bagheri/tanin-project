import { http } from '@/config/axios';
import { IUser } from '@/shared/types';
import { GroupSchemaType } from '../types/chat.schema';
import { IGroupInfoSheetResponse } from '../types/chat';

export interface SendChatMessageData {
  recipient_id: number | string;
  message: string | File;
  message_type: 'text' | 'file' | 'image';
  type: string;
}

export interface ChatResult {
  id: number;
  name: string;
  description: string | null;
  profile: string | null;
  chat_type: 'group' | 'user';
}

export interface GetAllChatsResult {
  groupsChats: ChatResult[];
  privateChats: ChatResult[];
}

export interface GetMessagesResult {
  id: number;
  created_at: string;
  from_id: number;
  message: string;
  message_type: 'text';
  reply_id: number | null;
  reply_to: number | null;
  seen: boolean;
  to_id: number;
  type: 'image' | 'file' | 'text';
  updated_at: string;
  user_type: 'group';
}

export async function getAllChatsApi(): Promise<GetAllChatsResult> {
  try {
    const { data: chatData } = (await http.get('/list_chat')) as {
      data: { data: { chats: ChatResult[] } };
    };

    const {
      data: { chats },
    } = chatData || {};

    return {
      groupsChats: chats.filter((chat) => chat.chat_type === 'group'),
      privateChats: chats.filter((chat) => chat.chat_type === 'user'),
    };
  } catch (error) {
    console.log(error);
    return {
      groupsChats: [],
      privateChats: [],
    };
  }
}

export async function getAllUsersApi(): Promise<IUser[]> {
  try {
    const { data: users } = await http.get('/users');

    const { data } = users || {};

    return data;
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function deleteChatApi(chatId: string | number, type: 'group' | 'private') {
  return type === 'group'
    ? http.delete(`/groups/${chatId}`).then(({ data }) => data)
    : http.delete(`/delete_chat/${chatId}`).then(({ data }) => data);
}

export async function createGroupApi(groupData: GroupSchemaType) {
  return http
    .post('/groups', groupData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(({ data }) => {
      console.log(data);
      return data;
    })
    .catch((error) => console.log(error));
}

export const getMessagesApi = async (
  chatId: string | number,
  chatType: 'group' | 'private'
): Promise<GetMessagesResult[]> => {
  try {
    const { data: messages } =
      chatType === 'group'
        ? await http.get(`/messages?group_id=${chatId}&type=public`)
        : await http.get(`/messages?user_id2=${chatId}&type=private`);

    const { data } = messages || {};

    return data || [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

export async function getChatDetailsApi(
  chatId: string | number,
  chatType: 'group' | 'private'
): Promise<IGroupInfoSheetResponse | null> {
  try {
    const { data: chatMessages } =
      chatType === 'group'
        ? await http.get(`/groups/${chatId}`)
        : await http.get(`/users/${chatId}`);

    const data = chatType === 'group' ? chatMessages : chatMessages.data;

    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
}

export async function sendChatMessageApi(data: SendChatMessageData) {
  return http
    .post(`/messages`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then(({ data }) => data);
}

export async function inviteUsersToGroupApi({
  userIds,
  groupId,
}: {
  userIds: (string | number)[];
  groupId: string | number;
}) {
  return http
    .post(`/user_groups/add`, { group_id: groupId, user_ids: userIds })
    .then(({ data }) => data);
}

export async function removeUserFromGroupApi({
  userId,
  groupId,
}: {
  userId: string | number;
  groupId: string | number;
}) {
  return http
    .post(`/user_groups/remove`, { user_id: userId, group_id: groupId })
    .then(({ data }) => data);
}

export async function updateGroupNameApi({
  name,
  groupId,
}: {
  name: string;
  groupId: string | number;
}) {
  return http.put(`/groups/${groupId}`, { name, group_id: groupId }).then(({ data }) => data);
}

export async function deleteMessageApi({ messageId }: { messageId: string | number }) {
  return http.delete(`/messages/${messageId}`).then(({ data }) => data);
}
