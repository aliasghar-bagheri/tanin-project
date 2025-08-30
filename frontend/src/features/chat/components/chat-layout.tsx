"use client";

import { useMemo, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import { Search, Plus, Loader2 } from "lucide-react";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { useIsMobile } from "@/shared/hooks/use-is-mobile";
import { ChatResult } from "@/features/chat/services/chat.service";
import { ChatList } from "./chat-list";
import { CreateGroupDialog } from "./create-group-dialog";
import { CreatePrivateChatDialog } from "./create-private-chat-dialog";

interface ChatLayoutProps {
  privateChats: ChatResult[];
  groups: ChatResult[];
  activeChat: string | null;
  onSelectChat: (id: string, type: "private" | "group") => void;
  isLoading?: boolean;
}

export function ChatLayout({
  privateChats,
  groups,
  activeChat,
  onSelectChat,
  isLoading = false,
}: ChatLayoutProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [createGroupOpen, setCreateGroupOpen] = useState(false);
  const [createPrivateChatOpen, setCreatePrivateChatOpen] = useState(false);
  const isMobile = useIsMobile();

  const filteredPrivateChats = useMemo(
    () => privateChats.filter(chat => chat.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [privateChats, searchQuery]
  );

  const filteredGroups = useMemo(
    () => groups.filter(group => group.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [groups, searchQuery]
  );

  return (
    <div className="w-full md:w-80 border-l h-full flex flex-col bg-background">
      <div className="p-3 md:p-4 border-b">
        <div className="relative">
          <Search className="absolute right-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="جستجو"
            className="pr-8"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="private" className="flex-1 flex flex-col">
        <TabsList className="grid grid-cols-2 mx-3 md:mx-4 mt-2">
          <TabsTrigger value="groups">گروه ها</TabsTrigger>
          <TabsTrigger value="private">چت های خصوصی</TabsTrigger>
        </TabsList>

        <TabsContent value="private">
          <div className="px-3 md:px-4 py-2 flex justify-between items-center">
            <h3 className="text-sm font-medium">گفتگوهای شما</h3>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1"
              onClick={() => setCreatePrivateChatOpen(true)}
            >
              <Plus className="h-4 w-4" /> جدید
            </Button>
          </div>
          <ScrollArea className="flex-1">
            {isLoading ? (
              <div className="flex justify-center items-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <ChatList
                chats={filteredPrivateChats}
                activeChat={activeChat}
                onSelectChat={id => onSelectChat(id, "private")}
                type="private"
                isMobile={isMobile}
              />
            )}
          </ScrollArea>
        </TabsContent>

        <TabsContent value="groups">
          <div className="px-3 md:px-4 py-2 flex justify-between items-center">
            <h3 className="text-sm font-medium">گروه های شما</h3>
            <Button
              variant="outline"
              size="sm"
              className="h-8 gap-1"
              onClick={() => setCreateGroupOpen(true)}
            >
              <Plus className="h-4 w-4" /> جدید
            </Button>
          </div>
          <ScrollArea className="flex-1">
            {isLoading ? (
              <div className="flex justify-center items-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <ChatList
                chats={filteredGroups}
                activeChat={activeChat}
                onSelectChat={id => onSelectChat(id, "group")}
                type="group"
                isMobile={isMobile}
              />
            )}
          </ScrollArea>
        </TabsContent>
      </Tabs>

      <CreateGroupDialog open={createGroupOpen} onOpenChange={setCreateGroupOpen} />

      <CreatePrivateChatDialog
        open={createPrivateChatOpen}
        onOpenChange={setCreatePrivateChatOpen}
      />
    </div>
  );
}
