'use client';

import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/avatar';
import { Button } from '@/shared/components/ui/button';
import { X, Info, UsersIcon } from 'lucide-react';
import { MessageInput } from './message-input';
import { ScrollArea } from '@/shared/components/ui/scroll-area';
import { MessageItem } from './message-item';
import { useGetChatDetails, useGetMessages, useSendMessage } from '@/features/chat/hooks/useChat';
import { QUERY_KEYS } from '@/shared/lib/tanstack-query/QueryKeys';
import { handleError } from '@/shared/lib/utils';
import { toast } from 'sonner';
import { useAuth } from '@/features/auth/context/auth-context';
import { GroupInfoSheet } from './group-info-sheet';
import SpinnerMini from '@/shared/components/ui/spinner-mini';

interface ChatWindowProps {
  chatId: string;
  chatType: 'private' | 'group';
  onClose: () => void;
  isMobile?: boolean;
}

export function ChatWindow({ chatId, chatType, onClose, isMobile = false }: ChatWindowProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  const [groupInfoOpen, setGroupInfoOpen] = useState(false);

  const { user } = useAuth();

  //* Fetch chat details
  const {
    data: chat,
    isLoading: isLoadingChat,
    error: chatError,
  } = useGetChatDetails(chatId, chatType);

  //* Fetch messages
  const {
    data: messages,
    isLoading: isLoadingMessages,
    error: messagesError,
  } = useGetMessages(chatId, chatType);

  // Send message
  const { mutateAsync: sendMessage } = useSendMessage(chatId, chatType);

  useEffect(() => {
    if (!isLoadingMessages) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoadingMessages]);

  const handleSendMessage = async (text: string, file: File | null) => {
    try {
      if (text) {
        await sendMessage({
          message_type: 'text',
          message: text,
          type: chatType === 'group' ? 'public' : 'private',
          recipient_id: chatId,
        });
      }
      if (file) {
        const fileType = file.type.startsWith('image/') ? 'image' : 'file';
        await sendMessage({
          message_type: fileType,
          message: file,
          type: chatType === 'group' ? 'public' : 'private',
          recipient_id: chatId,
        });
      }
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };

  // Show loading state
  if (isLoadingChat) {
    return (
      <div className="flex flex-col h-full w-full items-center justify-center">
        <SpinnerMini />
      </div>
    );
  }

  // Show error state
  if (chatError) {
    return (
      <div className="flex flex-col h-full w-full items-center justify-center p-4">
        <p className="text-destructive mb-2">خطا در بارگذاری گفتگو</p>
        <p className="text-muted-foreground text-sm text-center">
          {handleError(messagesError || 'خطایی رخ داد. لطفا دوباره تلاش کنید.')}
        </p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() =>
            queryClient.invalidateQueries({
              queryKey: [QUERY_KEYS.GET_ALL_CHATS, chatId, chatType],
            })
          }>
          تلاش مجدد
        </Button>
      </div>
    );
  }

  if (!user) return null;

  if (!chat) return null;

  return (
    <div className="flex flex-col h-full w-full border-r">
      {/* Chat header */}

      <div className="flex items-center justify-between px-4 py-2 border-b">
        <div className="flex items-center">
          <Avatar className="h-10 w-10 ml-3">
            <AvatarImage src={chatType === 'group' ? chat.image : chat.profile} alt={chat?.name} />
            <AvatarFallback>{chat?.name ? chat.name[0] : ''}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="font-semibold">{chat.name}</h2>
            {chatType === 'group' && (
              <div className="flex items-center text-xs text-muted-foreground">
                <UsersIcon className="h-3 w-3 ml-1" />
                {chat.users_count} عضو
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center">
          {chatType === 'group' && (
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground"
              onClick={() => {
                if (chatType === 'group') {
                  setGroupInfoOpen(true);
                }
              }}>
              <Info className="h-5 w-5" />
            </Button>
          )}
          {!isMobile && (
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          )}
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        {isLoadingMessages ? (
          <div className="flex justify-center items-center h-full">
            <SpinnerMini />
          </div>
        ) : messagesError ? (
          <div className="flex flex-col items-center justify-center h-full">
            <p className="text-destructive mb-2">خطا در بارگذاری پیام‌ها</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                queryClient.invalidateQueries({ queryKey: ['messages', chatId, chatType] })
              }>
              تلاش مجدد
            </Button>
          </div>
        ) : messages?.length === 0 ? (
          <div className="flex justify-center items-center translate-y-20 text-muted-foreground">
            هنوز پیامی ارسال نشده است. اولین پیام را ارسال کنید.
          </div>
        ) : (
          <div className="space-y-4">
            {messages?.map((message) => (
              <MessageItem key={message.id} message={message} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </ScrollArea>

      {/* Message input */}
      <div className="border-t p-2 md:p-4">
        <MessageInput
          onSendMessage={handleSendMessage}
          placeholder={'پیامی بنویسید'}
          isMobile={isMobile}
          disabled={isLoadingMessages || !!messagesError}
        />
      </div>

      {/* Group Info Sheet */}
      {chatType === 'group' && (
        <GroupInfoSheet open={groupInfoOpen} onOpenChange={setGroupInfoOpen} groupId={chatId} />
      )}
    </div>
  );
}
