"use client";

import { getFileExtension } from "@/shared/lib/utils";
import { buttonVariants } from "../ui/button";
import { EyeIcon } from "lucide-react";

interface FilePreviewProps {
  fileUrl: string;
  fileName: string;
}

export const FilePreview = ({ fileUrl, fileName }: FilePreviewProps) => {
  const ext = getFileExtension(fileName);

  const classNames = buttonVariants({ variant: "ghost", size: "sm" });

  const isPreviewable =
    ["jpg", "jpeg", "png", "gif", "mp4", "webm"].includes(ext) ||
    ext === "pdf" ||
    ext === "txt";

  if (isPreviewable) {
    return (
      <a
        href={fileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={classNames}
      >
        <EyeIcon />
        مشاهده
      </a>
    );
  }

  return (
    <div className="text-sm text-muted-foreground">
      فایل قابل پیش‌نمایش نیست
    </div>
  );
};
