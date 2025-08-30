'use client';

import { ChangeEvent, forwardRef, InputHTMLAttributes, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './avatar';
import { Edit2Icon, Users2 } from 'lucide-react';
import { Input } from './input';
import { buttonVariants } from './button';
import { Label } from './label';
import { ZodError } from 'zod';
import { toast } from 'sonner';
import { AvatarSchema } from '@/shared/validations';
import { cn } from '@/shared/lib/utils';

interface AvatarUploaderProps extends InputHTMLAttributes<HTMLInputElement> {
  src?: string;
  fallback?: string;
  handleChange?: (file: File) => void;
}

const AvatarUploader = forwardRef<HTMLInputElement, AvatarUploaderProps>(
  (
    { src, handleChange, fallback, id = 'avatarUploader', name = 'avatarUploader', ...props },
    ref
  ) => {
    const [preview, setPreview] = useState<string | undefined>(src);

    const handleChangeAvatar = (event: ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files;

      if (files && files?.length > 0) {
        try {
          AvatarSchema.parse(files[0]);

          const fileUrl = URL.createObjectURL(files[0]);
          setPreview(fileUrl);
          if (handleChange) handleChange(files[0]);
        } catch (error) {
          const message = error instanceof ZodError ? error.issues[0].message : 'مشکلی رخ داد';
          return toast.error(message);
        }
      }
    };

    return (
      <div className="relative w-24 h-24 ">
        <Avatar onChange={handleChangeAvatar} className="relative w-full h-full">
          <AvatarImage src={preview} alt="پروفایل کاربر" className="object-cover" />
          <AvatarFallback>{fallback ?? <Users2 />}</AvatarFallback>
        </Avatar>
        <Input
          ref={ref}
          {...props}
          type="file"
          id={id}
          name={name}
          onChange={handleChangeAvatar}
          className="hidden"
        />
        <Label
          htmlFor={id}
          className={cn(
            'absolute -bottom-1 -left-1 cursor-pointer !rounded-full',
            buttonVariants({ variant: 'secondary', size: 'icon' })
          )}>
          <Edit2Icon />
        </Label>
      </div>
    );
  }
);

AvatarUploader.displayName = 'AvatarUploader';

export default AvatarUploader;
