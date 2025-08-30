"use client";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Loader2 } from "lucide-react";
import { useIsMobile } from "@/shared/hooks/use-is-mobile";
import { useCreateGroup } from "@/features/chat/hooks/useChat";
import { handleError } from "@/shared/lib/utils";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";
import { Textarea } from "@/shared/components/ui/textarea";
import { GroupSchema, GroupSchemaType } from "../types/chat.schema";
import AvatarUploader from "@/shared/components/ui/avatar-uploader";

interface CreateGroupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateGroupDialog({ open, onOpenChange }: CreateGroupDialogProps) {
  const isMobile = useIsMobile();

  const { mutateAsync: createGroup, isPending: isCreating } = useCreateGroup();

  const form = useForm<GroupSchemaType>({
    resolver: zodResolver(GroupSchema),
    mode: "onTouched",
    defaultValues: {
      image: "",
      name: "",
      description: "",
    },
  });

  async function onSubmit(values: GroupSchemaType) {
    try {
      const { message } = await createGroup(values);
      toast.success(message);
      onOpenChange(false);
      form.reset();
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className={isMobile ? "w-[95%] p-4 sm:max-w-[425px]" : "sm:max-w-[425px]"}>
        <DialogHeader className="my-3">
          <DialogTitle className="text-center">ساخت گروه جدید</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem className="col-span-full mb-5">
                    <FormControl>
                      <AvatarUploader onBlur={field.onBlur} handleChange={field.onChange} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>نام گروه</FormLabel>
                    <FormControl>
                      <Input {...field} type="text" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>توضیحات</FormLabel>
                    <FormControl>
                      <Textarea {...field} className="max-h-40 resize-none" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <DialogFooter className={isMobile ? "flex-col space-y-2" : ""}>
                <Button
                  type="submit"
                  disabled={!form.formState.isValid || isCreating}
                  className={isMobile ? "w-full" : ""}
                >
                  {isCreating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  ساخت گروه
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
