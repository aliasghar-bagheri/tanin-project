'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/shared/components/ui/avatar';
import { Button } from '@/shared/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog';
import { LoaderIcon, XIcon } from 'lucide-react';
import { Dispatch, ReactNode, SetStateAction, useEffect, useState } from 'react';
import { handleError } from '@/shared/lib/utils';
import { toast } from 'sonner';
import { UserRoles } from '@/shared/types';
import { useRouter } from 'next/navigation';
import { getUserAccessInquiryApi, updateUsersAccessApi } from '../services/inquiry.service';
import { Checkbox } from '@/shared/components/ui/checkbox';
import { Label } from '@/shared/components/ui/label';

interface User {
  user_id: string | number;
  user_name: string;
  user_profile: string;
  user_roles: UserRoles;
}

interface I_UserAccessForm {
  inquiryId: string;
  btnTrigger?: ReactNode;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export default function UserAccessForm({
  inquiryId,
  btnTrigger,
  isOpen,
  setIsOpen,
}: I_UserAccessForm) {
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const [users, setUsers] = useState<User[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);

  const toggleUserAccess = (userId: string | number) => {
    const selectUser = users.find((user) => user.user_id === userId);
    const userExist = selectedUsers.find((user) => user.user_id === userId);

    if (!userExist && selectUser) {
      setSelectedUsers((prevUsers) => [...prevUsers, selectUser]);
    } else {
      setSelectedUsers((prevUsers) => prevUsers.filter((user) => user.user_id !== userId));
    }
  };

  const removeSelectedUser = (userId: string | number) => {
    setSelectedUsers((prevUsers) => prevUsers.filter((user) => user.user_id !== userId));
  };

  const handleSubmit = async () => {
    try {
      const { message } = await updateUsersAccessApi(inquiryId, selectedUsers);
      toast.success(message);
      setIsOpen(false);
      router.refresh();
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      const data = await getUserAccessInquiryApi(inquiryId);

      const { users_inquiry, users_system } = data || {};

      if (users_inquiry && users_system) {
        setUsers(users_system);
        setSelectedUsers(users_inquiry);
      }
      setIsLoading(false);
    };

    if (inquiryId && isOpen) {
      fetchData();
    }
  }, [inquiryId, isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{btnTrigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="mx-auto">دسترسی به کاربران</DialogTitle>
        </DialogHeader>
        <div className="py-5 space-y-3">
          <div className="border-b">
            <p className="text-xs border-b pb-3">نام و نام خانوادگی</p>
            {isLoading && <LoaderIcon className="animate-spin mx-auto" />}
            <div className="py-3 max-h-80 overflow-y-auto space-y-3">
              {users &&
                users.length > 0 &&
                users.map((user) => {
                  const isAccess = selectedUsers.some((u) => u.user_id === user.user_id);
                  return (
                    <div key={user.user_id} className="flex items-center gap-x-2 py-2">
                      <Checkbox
                        onCheckedChange={() => toggleUserAccess(user.user_id)}
                        checked={isAccess}
                        id={`${user.user_id}`}
                      />
                      <Label
                        htmlFor={`${user.user_id}`}
                        className="flex items-center gap-x-2 w-full">
                        <Avatar>
                          <AvatarImage src={user.user_profile} />
                          <AvatarFallback>{user.user_name[0]}</AvatarFallback>
                        </Avatar>
                        <p className="text-gray-900">{user.user_name}</p>
                      </Label>
                    </div>
                  );
                })}
            </div>
          </div>
          <div className="space-y-3">
            <Label>کاربران انتخاب شده</Label>
            <div className="min-h-10 w-full flex-wrap gap-2 rounded-md border border-input flex bg-background p-1 text-base">
              {selectedUsers &&
                selectedUsers.length > 0 &&
                selectedUsers.map((user) => (
                  <div
                    key={user.user_id}
                    className="flex items-center p-2 gap-x-2 rounded bg-gray-100">
                    <Avatar className="size-6 border border-primary">
                      <AvatarImage src={user.user_profile} />
                      <AvatarFallback>{user.user_name[0]}</AvatarFallback>
                    </Avatar>
                    <p className="text-xs text-gray-600">{user.user_name}</p>
                    <span
                      onClick={() => removeSelectedUser(user.user_id)}
                      className="cursor-pointer">
                      <XIcon className="size-4" />
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
        <DialogFooter className="flex items-center gap-x-3">
          <DialogClose asChild>
            <Button variant="secondary">انصراف</Button>
          </DialogClose>
          <Button onClick={handleSubmit}>ثبت</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
