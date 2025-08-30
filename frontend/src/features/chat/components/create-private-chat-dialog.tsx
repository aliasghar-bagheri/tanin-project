"use client";

import type React from "react";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { RadioGroup, RadioGroupItem } from "@/shared/components/ui/radio-group";
import { Loader2, Search } from "lucide-react";
import { useIsMobile } from "@/shared/hooks/use-is-mobile";
import { ScrollArea } from "@/shared/components/ui/scroll-area";
import { useGetAllUsers } from "@/features/chat/hooks/useChat";
import { useAuth } from "@/features/auth/context/auth-context";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/shared/lib/tanstack-query/QueryKeys";

interface CreatePrivateChatDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreatePrivateChatDialog({ open, onOpenChange }: CreatePrivateChatDialogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const isMobile = useIsMobile();

  const queryClient = useQueryClient();

  const { user } = useAuth();

  // Fetch available users
  const { data: users = [], isLoading: loadingUsers } = useGetAllUsers({ enabled: open });

  // Filtered users based on search query
  const filteredUsers = users.filter(
    userItem =>
      userItem.id !== user?.id && userItem.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = () => {
    if (selectedUser) {
      const selectedUserExist = users.find(userItem => `${userItem.id}` === selectedUser);

      if (!selectedUserExist) {
        toast.error("کاربر وجود ندارد");
        return;
      }

      queryClient.setQueryData([QUERY_KEYS.GET_ALL_CHATS], ({ groupsChats, privateChats }) => {
        return {
          groupsChats,
          privateChats: [selectedUserExist, ...(privateChats || [])],
        };
      });

      setSelectedUser(null);
      setSearchQuery("");
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={isMobile ? "w-[95%] p-4 sm:max-w-[425px]" : "sm:max-w-[425px]"}>
        <DialogHeader>
          <DialogTitle className="text-center my-3">گفتگو جدید</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="search-users">جستجو کاربر</Label>
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="search-users"
                className="pl-8"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label>یک کاربر انتخاب کنید</Label>
            {loadingUsers ? (
              <div className="flex justify-center items-center h-20">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : filteredUsers.length > 0 ? (
              <ScrollArea className={isMobile ? "h-[250px]" : "h-60"}>
                <RadioGroup value={selectedUser || ""} onValueChange={setSelectedUser}>
                  <div className="space-y-2">
                    {filteredUsers.map(user => (
                      <div
                        key={user.id}
                        className={`flex items-center space-x-2 p-2 rounded-md ${
                          selectedUser === `${user.id}` ? "bg-accent" : "hover:bg-accent/50"
                        } ${isMobile ? "py-3" : ""}`}
                      >
                        <label
                          htmlFor={`user-${user.id}`}
                          className="flex items-center justify-end text-right space-x-3 cursor-pointer flex-1 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          <div className="flex flex-col">
                            <span className="text-sm font-medium">{user.name}</span>
                          </div>
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={user.profile} alt={user.name} />
                            <AvatarFallback>{user.name[0]}</AvatarFallback>
                          </Avatar>
                          <RadioGroupItem
                            id={`user-${user.id}`}
                            value={`${user.id}`}
                            className="peer"
                          />
                        </label>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </ScrollArea>
            ) : (
              <div className="flex justify-center items-center h-20 border rounded-md">
                <p className="text-muted-foreground">کاربری وجود ندارد</p>
              </div>
            )}
          </div>
        </div>

        <DialogFooter className={isMobile ? "flex-col space-y-2" : ""}>
          <Button
            onClick={handleSubmit}
            type="submit"
            disabled={!selectedUser}
            className={isMobile ? "w-full" : ""}
          >
            شروع گفتگو
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
