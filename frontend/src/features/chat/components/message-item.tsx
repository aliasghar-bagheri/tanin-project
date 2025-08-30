"use client";

import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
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
import { MoreVertical, LoaderIcon, CheckCheckIcon, CheckIcon, FileIcon } from "lucide-react";
import { useIsMobile } from "@/shared/hooks/use-is-mobile";
import { cn, handleError, toLocalDateString } from "@/shared/lib/utils";
import { GetMessagesResult } from "@/features/chat/services/chat.service";
import { useDeleteMessage } from "@/features/chat/hooks/useChat";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/context/auth-context";
import Image from "next/image";
import DownloadFileButton from "@/shared/components/download-file-button";

interface MessageItemProps {
  message: GetMessagesResult;
}

export function MessageItem({ message }: MessageItemProps) {
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const isMobile = useIsMobile();

  const { user } = useAuth();

  const isMe = message.from_id === user?.id;

  const { mutateAsync: deleteMessage, isPending: isDeleting } = useDeleteMessage();

  const handleDelete = async (messageId: string | number) => {
    try {
      await deleteMessage({ messageId });
      setShowDeleteAlert(false);
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };

  const messageRender = (messageValue: string, messageType: "image" | "file" | "text") => {
    switch (messageType) {
      case "text":
        return (
          <p className="overflow-hidden p-3 text-sm md:text-base whitespace-pre-line">
            {messageValue}
          </p>
        );
      case "image":
        return (
          <div className="relative">
            <div className="w-48 h-48 rounded-lg overflow-hidden relative">
              <Image src={messageValue} fill alt={messageValue} className="object-cover" />
            </div>
            <DownloadFileButton size="sm" url={messageValue} className="absolute bottom-2 left-2" />
          </div>
        );
      case "file":
        return (
          <div className="rounded-lg w-auto overflow-hidden relative flex items-center gap-2 bg-white m-2 p-4 text-gray-600">
            <DownloadFileButton url={messageValue} />
            <div className="max-w-36 overflow-x-auto">
              <p className="w-full">{messageValue.split("/").at(-1)}</p>
            </div>
            <div className="flex flex-col items-center gap-y-2">
              <FileIcon />
              <p className="text-xs uppercase">{messageValue.split(".").at(-1)}</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`flex w-full ${isMe ? "justify-start" : "justify-end"}`}>
      <div className={`flex max-w-[90%] md:max-w-[75%] ${isMe ? "flex-row" : "flex-row-reverse"}`}>
        <div className="flex-1 min-w-0">
          <div className={`relative group ${isMe ? "text-right" : "text-left"}`}>
            <div
              className={`overflow-hidden rounded-lg ${
                isMe ? "bg-primary border-2 w-auto text-primary-foreground" : "bg-accent"
              }`}
            >
              {messageRender(message.message, message.message_type)}
            </div>

            {isMe && (
              <div className={cn("absolute top-0 left-0 -translate-x-full transition-opacity")}>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full">
                      <MoreVertical className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align={isMe ? "end" : "start"} side="top">
                    <AlertDialog open={showDeleteAlert} onOpenChange={setShowDeleteAlert}>
                      <AlertDialogTrigger asChild>
                        <DropdownMenuItem
                          className="text-destructive focus:text-destructive"
                          onSelect={e => {
                            e.preventDefault();
                            setShowDeleteAlert(true);
                          }}
                        >
                          حذف پیام
                        </DropdownMenuItem>
                      </AlertDialogTrigger>
                      <AlertDialogContent className={cn({ "w-[95%]": isMobile })}>
                        <AlertDialogHeader>
                          <AlertDialogTitle className="text-right">
                            آیا مطمئن هستید ؟
                          </AlertDialogTitle>
                          <AlertDialogDescription className="text-right">
                            این عمل قابل بازگشت نیست. پیام به طور دائمی حذف خواهد شد.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter
                          className={cn("grid gap-5", isMobile ? "grid-cols-1" : "grid-cols-2")}
                        >
                          <AlertDialogCancel>انصراف</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={event => {
                              event.preventDefault();
                              handleDelete(message.id);
                            }}
                            disabled={isDeleting}
                            className="bg-destructive hover:bg-destructive/80"
                          >
                            {isDeleting && <LoaderIcon className=" animate-spin" />}
                            حذف
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}

            <div
              className={cn(
                "flex items-center text-xs gap-3 text-muted-foreground mt-1",
                isMe ? "justify-end flex-row-reverse" : "justify-start"
              )}
            >
              <span>
                {toLocalDateString(message.created_at, { hour: "2-digit", minute: "2-digit" })}
              </span>
              <span className="mr-1 flex items-center size-3">
                {message.seen ? <CheckCheckIcon /> : <CheckIcon />}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
