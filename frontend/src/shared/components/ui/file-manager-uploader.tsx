'use client';

import { ChangeEvent, useCallback, useState } from 'react';
import { Button, buttonVariants } from '@/shared/components/ui/button';
import { FilePlus2Icon, File, Loader2, XIcon, Download } from 'lucide-react';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { toast } from 'sonner';
import { cn, handleError, isPreviewable } from '@/shared/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog';
import { Badge } from '@/shared/components/ui/badge';
import { ScrollArea } from '@/shared/components/ui/scroll-area';
import { downloadFile } from '@/shared/services/file.service';
import { FilePreview } from '../file/file-preview';

interface I_FileManagerUploaderProps {
  id?: string;
  label?: string;
  files?: string[];
  onFileUpload: (files: File[]) => Promise<void>;
  onFileDelete: (fileUrl: string) => void;
  disabled?: boolean;
  triggerLabel?: string;
  allowedTypes?: string[];
  maxFileSize?: number;
  requestForDownload: string;
  purchaseProcessId: number;
}

export default function FileManagerUploader({
  id = 'fileManagerUploader',
  label = 'مدیریت فایل ها',
  files = [],
  onFileUpload,
  onFileDelete,
  disabled = false,
  triggerLabel = 'مدیریت فایل ها',
  allowedTypes,
  maxFileSize = 10 * 1024 * 1024,
  purchaseProcessId,
}: I_FileManagerUploaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const receivedFiles = event.target.files;

      if (receivedFiles && receivedFiles.length) {
        setIsUploading(true);
        const fileList = Array.from(receivedFiles);
        const validFiles: File[] = [];
        const invalidFiles: { name: string; reason: string }[] = [];

        for (const file of fileList) {
          if (file.size > maxFileSize) {
            invalidFiles.push({
              name: file.name,
              reason: `حجم فایل بیشتر از (${maxFileSize}) است`,
            });
            continue;
          }
          if (allowedTypes?.length && !allowedTypes.includes(file.type)) {
            invalidFiles.push({
              name: file.name,
              reason: `نوع فایل (${file.name}) مجاز نیست. نوع های مجاز: (${allowedTypes.join(
                ', '
              )})`,
            });
            continue;
          }

          validFiles.push(file);
        }

        invalidFiles.forEach(({ name, reason }) => toast.error(`خطا در آپلود ${name}: ${reason}`));

        try {
          await onFileUpload(validFiles);
        } catch (error) {
          const messsage = handleError(error);
          toast.error(messsage);
        }

        setIsUploading(false);
        event.target.value = '';
      }
    },
    [onFileUpload, allowedTypes, maxFileSize]
  );

  const removeFile = useCallback(
    (fileUrl: string) => {
      onFileDelete(fileUrl);
    },
    [onFileDelete]
  );

  const handleDownload = async (fileUrl: string, purchaseProcessId: string | number) => {
    try {
      const fileName = fileUrl.split('/').at(-1) || '';
      await downloadFile(fileName, `/process-buys/${purchaseProcessId}/download-file/`);
    } catch (error) {
      console.error('Error downloading file:', error);
      toast.error('خطا در دانلود فایل');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" disabled={disabled || isUploading}>
          {triggerLabel}{' '}
          {files?.length && (
            <Badge variant="secondary" className="ml-2">
              {files.length}
            </Badge>
          )}
          {isUploading && <Loader2 className="h-4 w-4 ml-2 animate-spin" />}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] w-full">
        <DialogHeader>
          <DialogTitle className="text-center">{label}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label
              htmlFor={`${id}-upload`}
              className={cn('cursor-pointer', buttonVariants({ variant: 'outline' }), {
                'opacity-50 pointer-events-none': disabled || isUploading,
              })}>
              <FilePlus2Icon className="h-4 w-4 ml-2" />
              آپلود فایل جدید
              {isUploading && <Loader2 className="h-4 w-4 ml-2 animate-spin" />}
            </Label>
            <Input
              type="file"
              id={`${id}-upload`}
              onChange={handleFileChange}
              disabled={disabled || isUploading}
              className="hidden"
              multiple
              accept={allowedTypes?.join(',')}
            />
          </div>
          <ScrollArea className="h-[300px] w-full">
            <div className="space-y-3 w-full">
              {files?.length === 0 ? (
                <p className="text-muted-foreground text-sm text-center py-2">فایلی موجود نیست</p>
              ) : (
                files?.map((fileUrl, index) => {
                  const filePreviewable = isPreviewable(fileUrl);

                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <File className="min-h-5 min-w-5 text-muted-foreground" />
                        <span className="text-sm font-medium truncate max-w-36">
                          {fileUrl.split('/').pop() || `فایل ${index + 1}`}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {filePreviewable && (
                          <FilePreview
                            fileUrl={fileUrl}
                            fileName={fileUrl.split('/').pop() || ''}
                          />
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownload(fileUrl, purchaseProcessId)}>
                          <Download className="h-4 w-4" />
                          دانلود
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(fileUrl)}
                          disabled={disabled || isUploading}
                          className="text-red-600 hover:text-red-800">
                          <XIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
