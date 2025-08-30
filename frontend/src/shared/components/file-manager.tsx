'use client';

import { memo, ReactNode, useState } from 'react';
import { Button } from '@/shared/components/ui/button';
import { File } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog';
import { Badge } from '@/shared/components/ui/badge';
import { ScrollArea } from '@/shared/components/ui/scroll-area';
import FileViewer from './file/file-viewer';

interface IFileItem {
  id: string | number;
  url: string;
  name?: string;
}

interface IFileManagerProps {
  inquiryFiles?: IFileItem[];
  labelInquiryFiles?: string;
  productFiles?: { productId: number; productName: string; files: string[] }[];
  labelProductFiles?: string;
  labelButton?: ReactNode;
}

const FileManager = ({
  inquiryFiles,
  productFiles,
  labelInquiryFiles,
  labelProductFiles,
  labelButton,
}: IFileManagerProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          {labelButton || 'مشاهده فایل‌ها'}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] w-full">
        <DialogHeader>
          <DialogTitle className="text-center">فایل‌های مرتبط</DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[400px] w-full">
          <div className="space-y-6 w-full">
            {/* Inquiry Files Section */}
            {inquiryFiles && inquiryFiles.length > 0 && (
              <div className="space-y-3 w-full">
                <div className="flex items-start justify-between">
                  <h3 className="font-medium text-wrap">
                    {labelInquiryFiles || 'فایل‌های استعلام'}
                  </h3>
                  <Badge variant="secondary">{inquiryFiles.length} فایل</Badge>
                </div>
                <div className="space-y-2">
                  {!inquiryFiles || inquiryFiles.length === 0 ? (
                    <p className="text-muted-foreground text-sm text-center py-2">
                      فایلی موجود نیست
                    </p>
                  ) : (
                    inquiryFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <div className="flex items-center gap-3">
                          <File className="min-h-5 min-w-5 text-muted-foreground" />
                        </div>
                        <p className="text-sm font-medium ml-auto">
                          {file.name || `فایل ${index}`}
                        </p>
                        <FileViewer fileName={file.name} fileUrl={file.url} />
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Product Files Sections */}
            {productFiles &&
              productFiles.length > 0 &&
              productFiles.map((product, index) => (
                <div key={index} className="space-y-3 w-full">
                  <div className="flex items-start justify-between">
                    <h3 className="font-medium text-wrap">
                      {labelProductFiles || `فایل‌های کالای ${product.productName}`}
                    </h3>
                    <Badge variant="secondary">{product.files.length} فایل</Badge>
                  </div>
                  <div className="space-y-2">
                    {!product.files || product.files.length === 0 ? (
                      <p className="text-muted-foreground text-sm text-center py-2">
                        فایلی موجود نیست
                      </p>
                    ) : (
                      product.files.map((fileUrl, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div className="flex items-center gap-3">
                            <File className="min-h-5 min-w-5 text-muted-foreground ml-2" />
                          </div>
                          <p className="text-sm font-medium ml-auto">
                            {fileUrl.split('/').pop() || ''}
                          </p>
                          <FileViewer fileUrl={fileUrl} fileName={fileUrl} />
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default memo(FileManager);
