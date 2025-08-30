"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Button } from "@/shared/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/components/ui/tabs";
import { Separator } from "@/shared/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/shared/components/ui/sheet";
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
import { Users, Paperclip, LogOut, Loader2Icon, UserPlusIcon, FileIcon } from "lucide-react";
import { useIsMobile } from "@/shared/hooks/use-is-mobile";
import { useGetChatDetails, useRemoveUserFromGroup } from "@/features/chat/hooks/useChat";
import { cn, handleError, toLocalDateString } from "@/shared/lib/utils";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { InviteUsersDialog } from "./invite-users-dialog";
import RemoveUserFromGroup from "./remove-user-from-group";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/context/auth-context";
import DownloadSource from "@/shared/components/ui/download-source";
import Image from "next/image";
import GroupProfileSection from "./group-profile-section";

interface GroupInfoSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groupId: string;
}

export function GroupInfoSheet({ open, onOpenChange, groupId }: GroupInfoSheetProps) {
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [leaveAlertOpen, setLeaveAlertOpen] = useState(false);

  const isMobile = useIsMobile();

  const { user } = useAuth();

  const { data: group, isLoading } = useGetChatDetails(groupId, "group", open);

  const { mutateAsync: leaveGroup, isPending: isLeaving } = useRemoveUserFromGroup();

  const handleLeaveGroup = async (groupId: string | number) => {
    try {
      await leaveGroup({ groupId, userId: user?.id || "" });
      setLeaveAlertOpen(false);
      onOpenChange(false);
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };
  if (!group || !group?.id) return null;

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className={cn(isMobile ? "w-full p-4" : "sm:max-w-md")}>
          <SheetHeader>
            <SheetTitle>اطلاعات گروه</SheetTitle>
          </SheetHeader>

          {isLoading ? (
            <div className="flex justify-center items-center h-40">
              <Loader2Icon className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : group ? (
            <div className="py-6">
              <GroupProfileSection group={group} />

              <Tabs defaultValue="members" className="w-full">
                <TabsList className="grid grid-cols-2 mb-4">
                  <TabsTrigger value="members">
                    <Users className="h-4 w-4 mr-2" />
                    اعضا
                  </TabsTrigger>
                  <TabsTrigger value="attachments">
                    <Paperclip className="h-4 w-4 mr-2" />
                    پیوست ها
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="members" className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-medium">{group.users_count} عضو</h4>
                    {group.creator_id === user?.id && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1"
                        onClick={() => setInviteDialogOpen(true)}
                      >
                        <UserPlusIcon className="h-4 w-4" />
                        دعوت
                      </Button>
                    )}
                  </div>

                  <ScrollArea className={isMobile ? "h-[250px]" : "h-[300px]"}>
                    <div dir="rtl" className="space-y-2">
                      {group.users.map(member => (
                        <div
                          key={member.id}
                          className="flex items-center justify-between p-2 rounded-md hover:bg-accent"
                        >
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={member.profile} alt={member.name} />
                              <AvatarFallback>{member.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium">{member.name}</span>
                            </div>
                          </div>
                          {member.id !== user?.id && group.creator_id === user?.id && (
                            <RemoveUserFromGroup groupId={groupId} userId={member.id} />
                          )}
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>

                {/* Attachment file group */}
                <TabsContent value="attachments" className="space-y-4">
                  <h4 className="text-sm font-medium">{group.files.length} فایل</h4>

                  <ScrollArea className={cn("", isMobile ? "h-[250px]" : "h-[300px]")}>
                    <div className="space-y-2">
                      {group.files.map(attachment => (
                        <div
                          key={attachment.id}
                          className="flex items-center justify-between p-2 rounded-md hover:bg-accent"
                        >
                          <div className="flex items-center gap-3">
                            <div className="h-12 w-12 rounded-md bg-primary/10 overflow-hidden flex items-center justify-center text-primary relative">
                              {attachment.message_type === "image" ? (
                                <Image
                                  src={attachment.message}
                                  fill
                                  className="object-cover"
                                  alt={attachment.message}
                                />
                              ) : (
                                <FileIcon size={18} />
                              )}
                            </div>
                            <div className="">
                              <span className="text-sm font-medium">
                                {attachment.message.split(".").at(-1)}
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-muted-foreground">
                                  {toLocalDateString(attachment.updated_at)}
                                </span>
                              </div>
                            </div>
                          </div>
                          <DownloadSource fileUrl={attachment.message} />
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </TabsContent>
              </Tabs>

              {group.creator_id !== user?.id && (
                <>
                  <Separator className="my-6" />
                  <AlertDialog open={leaveAlertOpen} onOpenChange={setLeaveAlertOpen}>
                    <AlertDialogTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full">
                        <LogOut className="h-4 w-4 mr-2" />
                        ترک گروه
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className={isMobile ? "w-[95%]" : ""}>
                      <AlertDialogHeader>
                        <AlertDialogTitle className="text-right">ترک گروه ؟</AlertDialogTitle>
                        <AlertDialogDescription className="text-right">
                          آیا مطمئنید که می خواهید از این گروه خارج شوید؟ برای پیوستن مجدد باید از
                          شما دعوت شود.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter
                        className={cn("grid grid-cols-2 gap-2", { "grid-cols-1": isMobile })}
                      >
                        <AlertDialogCancel>انصراف</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleLeaveGroup(groupId)}
                          className="bg-destructive hover:bg-destructive/80"
                        >
                          {isLeaving && <Loader2Icon className="mr-2 h-4 w-4 animate-spin" />}
                          ترک گروه
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </>
              )}
            </div>
          ) : (
            <div className="py-6 text-center text-muted-foreground">اطلاعات گروه یافت نشد</div>
          )}
        </SheetContent>
      </Sheet>

      {group.creator_id === user?.id && (
        <InviteUsersDialog
          open={inviteDialogOpen}
          onOpenChange={setInviteDialogOpen}
          groupId={groupId}
        />
      )}
    </>
  );
}
