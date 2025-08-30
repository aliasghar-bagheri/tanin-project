"use client";

import { DownloadIcon } from "lucide-react";
import { Button } from "./button";
import { memo } from "react";
import { cn, handleError } from "@/shared/lib/utils";
import { toast } from "sonner";
import { http } from "@/config/axios";

interface DownloadSourceProps {
  fileUrl: string;
  className?: string;
  disable?: boolean;
  fileName?: string;
}

const DownloadSource = ({ fileUrl = "", className = "", disable = false }: DownloadSourceProps) => {
  const handleDownload = async () => {
    if (!fileUrl) {
      toast.error("آدرس فایل نا معتبر است");
      return;
    }

    try {
      const response = await http.get(`/inquery/download_attached`, {
        params: { path: fileUrl },
        responseType: "blob",
      });

      const fileType = response.headers["content-type"];
      const blob = new Blob([response.data], { type: fileType });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;

      const contentDisposition = response.headers["content-disposition"];
      let fileName = "فایل دانلودی";
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="?(.+?)"?$/);
        if (match) {
          fileName = match[1];
        }
      }

      link.setAttribute("download", fileName);
      document.body.appendChild(link);
      link.click();

      // Cleanup
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("دانلود انجام نشد:", error);
      const message = handleError(error);
      toast.error(message);
    }
  };

  return disable ? (
    <Button disabled={disable} variant="ghost" size="icon" className={className}>
      <DownloadIcon />
    </Button>
  ) : (
    <Button
      variant="ghost"
      onClick={handleDownload}
      size="icon"
      className={cn("rounded-full", className)}
    >
      <DownloadIcon />
    </Button>
  );
};

export default memo(DownloadSource);
