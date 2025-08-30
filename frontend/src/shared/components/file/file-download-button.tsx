'use client';

import { downloadFile } from '@/shared/services/file.service';
import { toast } from 'sonner';
import { Button } from '../ui/button';
import { Download } from 'lucide-react';

interface FileDownloadButtonProps {
  fileUrl: string;
}

export default function FileDownloadButton({ fileUrl }: FileDownloadButtonProps) {
  const handleDownload = async (path: string) => {
    try {
      await downloadFile(path);
    } catch (error) {
      console.error('Error downloading file:', error);
      toast.error('خطا در دانلود فایل');
    }
  };

  return (
    <Button variant="ghost" size="sm" onClick={() => handleDownload(fileUrl)}>
      <Download className="h-4 w-4" />
      دانلود
    </Button>
  );
}
