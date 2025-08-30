import { downloadFile } from "@/shared/services/file.service";
import { Button, ButtonProps } from "@/shared/components/ui/button";
import { toast } from "sonner";
import { DownloadIcon } from "lucide-react";
import { cn } from "@/shared/lib/utils";

export default function DownloadFileButton({
  url,
  className = "",
  variant = "outline",
  size = "sm",
}: {
  url: string;
  className?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
}) {
  const handleDownload = async (path: string) => {
    try {
      await downloadFile(path);
    } catch (error) {
      console.error("Error downloading file:", error);
      toast.error("خطا در دانلود فایل");
    }
  };
  return (
    <Button
      variant={variant}
      size={size}
      onClick={() => handleDownload(url)}
      className={cn("text-primary", className)}
    >
      <DownloadIcon className="h-4 w-4" />
      دانلود
    </Button>
  );
}
