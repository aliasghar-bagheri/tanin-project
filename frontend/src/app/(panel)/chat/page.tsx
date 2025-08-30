"use client";

import { ChatLayout } from "@/features/chat/components/chat-layout";
import { ChatWindow } from "@/features/chat/components/chat-window";
import { EmptyState } from "@/features/chat/components/empty-state";
import { useGetAllChats } from "@/features/chat/hooks/useChat";
import { Button } from "@/shared/components/ui/button";
import { useIsMobile } from "@/shared/hooks/use-is-mobile";
import { ArrowRightIcon, MenuIcon } from "lucide-react";
import { useEffect, useState } from "react";

export default function ChatPage() {
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [activeChatType, setActiveChatType] = useState<"private" | "group" | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const isMobile = useIsMobile();

  const { data: chats, isFetching } = useGetAllChats();

  const handleSelectChat = (id: string, type: "private" | "group") => {
    setActiveChat(id);
    setActiveChatType(type);

    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  useEffect(() => {
    setSidebarOpen(!isMobile || !activeChat);
  }, [isMobile, activeChat]);

  return (
    <div className="h-full flex flex-col md:flex-row relative">
      {/* Mobile header */}
      {isMobile && (
        <div className="flex items-center justify-between p-2 border-b bg-background z-10">
          {activeChat && !sidebarOpen ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(true)}
              aria-label="بازگشت به لیست گفتگوها"
            >
              <ArrowRightIcon className="h-5 w-5" />
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="تغییر منو"
            >
              <MenuIcon className="h-5 w-5" />
            </Button>
          )}
          <h1 className="text-lg font-semibold">چت</h1>
          <div className="w-10" />
        </div>
      )}

      {/* Chat layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div
          className={`${sidebarOpen ? "flex" : "hidden"} md:flex ${
            activeChat && isMobile ? "w-full" : "md:w-80"
          } h-full transition-all duration-300 absolute md:relative z-20 bg-background`}
        >
          <ChatLayout
            privateChats={chats.privateChats}
            groups={chats.groupsChats}
            activeChat={activeChat}
            onSelectChat={handleSelectChat}
            isLoading={isFetching}
          />
        </div>

        {/* Chat window */}
        <div className={`${!sidebarOpen || !isMobile ? "flex" : "hidden"} md:flex flex-1 h-full`}>
          {activeChat ? (
            <ChatWindow
              chatId={activeChat}
              chatType={activeChatType!}
              onClose={() => {
                setActiveChat(null);
                setActiveChatType(null);
                if (isMobile) {
                  setSidebarOpen(true);
                }
              }}
              isMobile={isMobile}
            />
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </div>
  );
}
