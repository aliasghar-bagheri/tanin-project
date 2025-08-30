"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { LoaderIcon, MoreVertical } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/shared/components/ui/alert-dialog";
import { useState } from "react";
import { handleError } from "@/shared/lib/utils";
import { toast } from "sonner";
import { useDeleteChat } from "../hooks/useChat";
import { ChatResult } from "../services/chat.service";

interface ChatListProps {
  chats: ChatResult[];
  activeChat: string | null;
  onSelectChat: (id: string) => void;
  type: "private" | "group";
  isMobile?: boolean;
}

export function ChatList({
  chats,
  activeChat,
  onSelectChat,
  type,
  isMobile = false,
}: ChatListProps) {
  const [chatToDelete, setChatToDelete] = useState<string | null>(null);

  const { mutateAsync: deleteChat, isPending: isDeleting } = useDeleteChat();

  const handleDeleteChat = async () => {
    if (chatToDelete) {
      try {
        const { message } = await deleteChat({ chatId: chatToDelete, type });
        toast.success(message);
        setChatToDelete(null);
      } catch (error) {
        const message = handleError(error);
        toast.error(message);
      }
    }
  };

  return (
    <div className="px-2">
      {chats.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          {type === "private" ? "گفتگویی وجود ندارد" : "گروهی وجود ندارد"}
        </div>
      ) : (
        chats.map(chat => (
          <div
            key={chat.id}
            className={`flex items-center p-2 rounded-md cursor-pointer mb-1 ${
              activeChat === `${chat.id}` ? "bg-accent" : "hover:bg-accent/50"
            } ${isMobile ? "py-3" : ""}`}
            onClick={() => onSelectChat(`${chat.id}`)}
          >
            <Avatar className="h-10 w-10 ml-3">
              <AvatarImage src={chat.profile || ""} alt={chat.name} />
              <AvatarFallback>{chat.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0 flex flex-col gap-y-2">
              <div className="flex items-center">
                <p className="font-medium truncate">{chat.name}</p>
              </div>
            </div>
            <AlertDialog
              open={chatToDelete === `${chat.id}`}
              onOpenChange={open => !open && setChatToDelete(null)}
            >
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    className={`mr-2 h-8 w-8 rounded-full flex items-center justify-center text-muted-foreground hover:bg-accent ${
                      isMobile ? "h-10 w-10" : ""
                    }`}
                  >
                    <MoreVertical className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <AlertDialogTrigger asChild>
                    <DropdownMenuItem
                      className="text-destructive focus:text-destructive"
                      onSelect={() => {
                        setChatToDelete(`${chat.id}`);
                      }}
                    >
                      {type === "private" ? "حذف گفتگو" : "حذف گروه"}
                    </DropdownMenuItem>
                  </AlertDialogTrigger>
                </DropdownMenuContent>
              </DropdownMenu>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-right">آیا مطمئن هستید؟</AlertDialogTitle>
                  <AlertDialogDescription className="text-right">
                    {type === "private"
                      ? "این عمل قابل بازگشت نیست. این گفتگو و تمام پیام‌های آن به طور دائمی حذف خواهند شد."
                      : "این عمل قابل بازگشت نیست. این گروه و تمام پیام‌های آن به طور دائمی حذف خواهند شد."}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="grid grid-cols-2 gap-3">
                  <AlertDialogCancel>انصراف</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={event => {
                      event.preventDefault();
                      handleDeleteChat();
                    }}
                    disabled={isDeleting}
                    className="bg-destructive hover:bg-destructive/80"
                  >
                    {isDeleting && <LoaderIcon className="animate-spin" />}
                    حذف
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        ))
      )}
    </div>
  );
}
