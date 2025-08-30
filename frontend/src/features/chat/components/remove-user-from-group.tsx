"use client";

import { Button } from "@/shared/components/ui/button";
import { useRemoveUserFromGroup } from "@/features/chat/hooks/useChat";
import { handleError } from "@/shared/lib/utils";
import { Loader2Icon, TrashIcon } from "lucide-react";
import { toast } from "sonner";

interface RemoveUserFromGroupProps {
  groupId: string | number;
  userId: string | number;
}

export default function RemoveUserFromGroup({ groupId, userId }: RemoveUserFromGroupProps) {
  const { mutateAsync: removeUser, isPending: isRemoving } = useRemoveUserFromGroup();

  const handleRemoveUser = async (groupId: string | number, userId: string | number) => {
    try {
      const { message } = await removeUser({ groupId, userId });
      toast.success(message);
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };

  return (
    <Button
      onClick={() => handleRemoveUser(groupId, userId)}
      variant="ghost"
      size="icon"
      className="rounded-full"
      disabled={isRemoving}
    >
      {isRemoving ? <Loader2Icon className="animate-spin" /> : <TrashIcon />}
    </Button>
  );
}
