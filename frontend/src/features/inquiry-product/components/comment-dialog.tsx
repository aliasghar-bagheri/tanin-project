'use client';

import { Loader2Icon, LoaderIcon, MessageCircleMoreIcon, User } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog';
import { useAuth } from '@/features/auth/context/auth-context';
import { ReactNode, useEffect, useMemo, useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { getSubCommentDetailsApi } from '@/features/inquiry/services/comment.service';
import { useCreateNewSubComment, useEditSubComment } from '@/features/inquiry/hooks/useComment';
import { handleError, toPersianUserRole } from '@/shared/lib/utils';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useGetUserAccessInquiry } from '@/features/inquiry/hooks/useInquiry';
import { ScrollArea } from '@/shared/components/ui/scroll-area';
import { Checkbox } from '@/shared/components/ui/checkbox';
import TextareaField from '@/shared/components/ui/textarea-field';
import { CommentSchema, CommentSchemaType } from '@/features/inquiry/types/comment.schema';

type CommentDialogProps = {
  type: 'CREATE' | 'UPDATE';
  answerId: string | number;
  inquiryId: string | number;
  trigger?: ReactNode;
  subCommentId?: string | number;
};

export default function CommentDialog(props: CommentDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();

  const { data: users, isPending: isFetchingUsers } = useGetUserAccessInquiry({
    inquiryId: props.inquiryId,
    enabled: isOpen,
  });

  const filteredUsers = useMemo(
    () => users?.users_system.filter((userSystem) => userSystem.user_id !== user?.id),
    [users, user]
  );

  const { mutateAsync: createNewSubComment, isPending: isCreating } = useCreateNewSubComment();
  const { mutateAsync: editSubComment, isPending: isEditing } = useEditSubComment();

  const router = useRouter();

  const isUpdate = props.type === 'UPDATE';

  const form = useForm<CommentSchemaType>({
    resolver: zodResolver(CommentSchema),
    mode: 'onTouched',
    defaultValues: {
      forward_to: [],
      description: '',
    },
  });

  async function onSubmit(values: CommentSchemaType) {
    try {
      const selectedUsers =
        filteredUsers?.filter((user) => values.forward_to.includes(user.user_id)) || [];

      if (selectedUsers.length === 0) return;

      const { message } = isUpdate
        ? await editSubComment({
            subCommentData: {
              ...values,
              forward_to: `${values.forward_to}`,
            },
            answerId: props.answerId,
            inquiryId: props.inquiryId,
            subCommentId: props.subCommentId || '',
            forwardUsers: selectedUsers.map((user) => user.user_id),
          })
        : await createNewSubComment({
            subCommentData: {
              ...values,
              forward_to: `${values.forward_to}`,
            },
            answerId: props.answerId,
            inquiryId: props.inquiryId,
            forwardUsers: selectedUsers.map((user) => user.user_id),
          });
      toast.success(message);
      form.reset();
      router.refresh();
      setIsOpen(false);
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  }

  useEffect(() => {
    async function fetchCommentData() {
      const data = await getSubCommentDetailsApi({ subCommentId: props.subCommentId || '' });

      if (data) {
        const forwardToIds = Array.isArray(data.forward_user)
          ? data.forward_user.map((id) => Number(id))
          : [Number(data.forward_user)];

        form.reset(
          {
            forward_to: forwardToIds,
            description: data.description,
          },
          { keepDirtyValues: true }
        );
      }
    }
    if (isOpen && props.type === 'UPDATE') {
      fetchCommentData();
    }
  }, [props, isOpen, form]);

  const isAuthorized = user?.roles === 'general_manager' || user?.roles === 'business_manager';

  if (!isAuthorized) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <div onClick={(event) => event.stopPropagation()} className="w-full">
          {props.trigger ? (
            <p>{props.trigger}</p>
          ) : (
            <Button variant="ghost" size="icon">
              <MessageCircleMoreIcon />
            </Button>
          )}
        </div>
      </DialogTrigger>
      <DialogContent onKeyDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}>
        <DialogHeader>
          <DialogTitle className="mx-auto">ارسال نظر</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="forward_to"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>ارجاع داده شود</FormLabel>
                  <FormControl>
                    <div className="grid gap-2">
                      {isFetchingUsers ? (
                        <div className="flex justify-center items-center h-20">
                          <Loader2Icon className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                      ) : filteredUsers && filteredUsers.length > 0 ? (
                        <ScrollArea className="h-60">
                          <div className="space-y-2">
                            {filteredUsers.map((user) => (
                              <div
                                key={user.user_id}
                                className="flex items-center space-x-2 p-2 rounded-md">
                                <label
                                  htmlFor={`user-${user.user_id}`}
                                  className="flex items-center gap-x-3 text-right cursor-pointer flex-1 peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                  <Checkbox
                                    id={`user-${user.user_id}`}
                                    checked={field.value?.includes(user.user_id)}
                                    onCheckedChange={(checked) => {
                                      const currentValue = field.value || [];
                                      if (checked) {
                                        field.onChange([...currentValue, user.user_id]);
                                      } else {
                                        field.onChange(
                                          currentValue.filter((id) => id !== user.user_id)
                                        );
                                      }
                                    }}
                                    className="peer"
                                  />
                                  <User />
                                  <div className="flex flex-col">
                                    <p className="font-medium">{user.user_name}</p>
                                    <span className="text-sm">
                                      {toPersianUserRole(user.user_roles)}
                                    </span>
                                  </div>
                                </label>
                              </div>
                            ))}
                          </div>
                        </ScrollArea>
                      ) : (
                        <div className="flex justify-center items-center h-20 border rounded-md">
                          <p className="text-muted-foreground">کاربری وجود ندارد</p>
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <TextareaField form={form} name="description" label="توضیحات" />

            <Button
              disabled={!form.formState.isValid || isCreating || isEditing}
              className="w-full">
              {(isCreating || isEditing) && <LoaderIcon className="animate-spin" />}
              {isUpdate ? 'بروزرسانی' : 'ثبت'}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
