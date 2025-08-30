"use client";

import type React from "react";

import { useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Label } from "@/shared/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { Loader2Icon } from "lucide-react";
import { useIsMobile } from "@/shared/hooks/use-is-mobile";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { useGetAllUsers, useInviteUsersToGroup } from "@/features/chat/hooks/useChat";
import { handleError } from "@/shared/lib/utils";
import { toast } from "sonner";
import { useAuth } from "@/features/auth/context/auth-context";

interface InviteUsersDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groupId: string;
}

export function InviteUsersDialog({ open, onOpenChange, groupId }: InviteUsersDialogProps) {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const isMobile = useIsMobile();

  const { user } = useAuth();

  // Fetch available users
  const { data: users, isLoading } = useGetAllUsers({ enabled: open });

  // Invite users mutation
  const { mutateAsync: inviteUsers, isPending: isInviting } = useInviteUsersToGroup();

  const handleUserToggle = (userId: string) => {
    setSelectedUsers(prev =>
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  const handleSendInvitation = async () => {
    try {
      if (selectedUsers.length > 0) {
        const { message } = await inviteUsers({ groupId, userIds: selectedUsers });

        toast.success(message);
        setSelectedUsers([]);
        onOpenChange(false);
      }
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };
  const filteredUsers = useMemo(() => {
    return users && users.length > 0 ? users.filter(userItem => userItem.id !== user?.id) : [];
  }, [users, user]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={isMobile ? "w-[95%] p-4 sm:max-w-[425px]" : "sm:max-w-[425px]"}>
        <DialogHeader>
          <DialogTitle className="text-center my-3">دعوت کاربران به گروه</DialogTitle>
          <DialogDescription className="text-center">
            کاربرانی را برای دعوت به این چت گروهی انتخاب کنید.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid gap-5">
            <Label>انتخاب کاربران برای دعوت</Label>
            {isLoading ? (
              <div className="flex justify-center items-center h-20">
                <Loader2Icon className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <ScrollArea className={isMobile ? "h-[250px]" : "h-60"}>
                <div className="space-y-2">
                  {filteredUsers && filteredUsers.length > 0 ? (
                    filteredUsers.map(user => (
                      <div
                        dir="rtl"
                        key={user.id}
                        className={`flex items-center gap-x-2 p-2 rounded-md hover:bg-accent ${
                          isMobile ? "py-3" : ""
                        }`}
                      >
                        <Checkbox
                          id={`invite-user-${user.id}`}
                          checked={selectedUsers.includes(`${user.id}`)}
                          onCheckedChange={() => handleUserToggle(`${user.id}`)}
                        />
                        <label
                          htmlFor={`invite-user-${user.id}`}
                          className="flex items-center gap-x-2 cursor-pointer flex-1"
                        >
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={user.profile} alt={user.name} />
                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium">{user.name}</span>
                        </label>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-sm translate-y-20 font-medium">
                      در حال حاضر کاربری یافت نشد
                    </p>
                  )}
                </div>
              </ScrollArea>
            )}
            <div className="text-xs text-muted-foreground">
              {selectedUsers.length} کاربران انتخاب شده
            </div>
          </div>
        </div>

        <DialogFooter className={isMobile ? "flex-col space-y-2" : ""}>
          <Button
            disabled={selectedUsers.length === 0 || isInviting}
            className={isMobile ? "w-full" : ""}
            onClick={handleSendInvitation}
          >
            {isInviting && <Loader2Icon className="animate-spin" />}
            دعوت کاربران
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
