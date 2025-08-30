import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { useUpdateGroupName } from "@/features/chat/hooks/useChat";
import { handleError } from "@/shared/lib/utils";
import { IGroupInfoSheetResponse } from "@/features/chat/types/chat";
import { CheckIcon, Edit2Icon, Loader2Icon, XIcon } from "lucide-react";
import React, { useState } from "react";
import { toast } from "sonner";

export default function GroupProfileSection({ group }: { group: IGroupInfoSheetResponse }) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState(group?.name || "");

  const { mutateAsync: updateGroupName, isPending: isUpdateGroupName } = useUpdateGroupName();

  const handleEditNameSave = async () => {
    try {
      if (editedName.trim()) {
        const { message } = await updateGroupName({ groupId: group.id, name: editedName.trim() });
        toast.success(message);
        setIsEditingName(false);
      } else {
        setIsEditingName(false);
      }
    } catch (error) {
      const message = handleError(error);
      console.log(message);
    }
  };

  return (
    <div className="flex flex-col items-center mb-6" data-testid="group-profile-section">
      {/* Group Avatar */}
      <div className="relative mb-4">
        <Avatar className="h-20 w-20 md:h-24 md:w-24">
          <AvatarImage src={group.profile} alt={group.name} />
          <AvatarFallback className="text-xl">{group.name[0]}</AvatarFallback>
        </Avatar>
      </div>

      {/* Group Name Edit */}
      {isEditingName ? (
        <div className="flex items-center gap-2 w-full max-w-xs">
          <Input
            value={editedName}
            onChange={e => setEditedName(e.target.value)}
            className="h-9"
            autoFocus
            data-testid="group-name-input"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={handleEditNameSave}
            disabled={isUpdateGroupName}
            data-testid="save-name-button"
          >
            {isUpdateGroupName ? (
              <Loader2Icon className="h-4 w-4 animate-spin" />
            ) : (
              <CheckIcon className="h-4 w-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsEditingName(false)}
            data-testid="cancel-edit-button"
          >
            <XIcon className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <h3 className="text-xl font-semibold" data-testid="group-name">
            {group.name}
          </h3>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => {
              setEditedName(group.name);
              setIsEditingName(true);
            }}
            data-testid="edit-name-button"
          >
            <Edit2Icon className="h-4 w-4" />
          </Button>
        </div>
      )}

      <details className="py-2">
        <summary>توضیحات گروه</summary>
        <p className="text-gray-600">{group.description}</p>
      </details>
    </div>
  );
}
