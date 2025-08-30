"use client";

import { ChangeEvent, useCallback, useState } from "react";
import { Button, buttonVariants } from "./button";
import { FilePlus2Icon, XIcon } from "lucide-react";
import { Input } from "./input";
import { Label } from "./label";
import { toast } from "sonner";
import { cn, formatFileSize, handleError } from "@/shared/lib/utils";
import { deleteFileApi } from "@/shared/services/file.service";

interface FileUploaderProps {
  id?: string;
  name?: string;
  initialFiles?: (File | { id: number | string; path: string })[];
  label?: string;
  disabled?: boolean;
  onBlur?: () => void;
  sectionType?: "inquiry" | "commodity" | "product";
  onChange: (files: (File | { id: number | string; path: string })[]) => void;
}

export default function FileUploader({
  id = "fileUploader",
  label = "پیوست",
  name = "fileUploader",
  initialFiles = [],
  sectionType,
  onChange,
  disabled = false,
  onBlur,
}: FileUploaderProps) {
  const [files, setFiles] =
    useState<({ id: number | string; path: string } | File)[]>(initialFiles);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const receivedFile = event.target.files;
    if (receivedFile && receivedFile.length) {
      const fileList = Array.from(receivedFile);
      setFiles((currentFiles) =>
        currentFiles ? [...currentFiles, ...fileList] : [...fileList]
      );
      const addedFiles = files ? [...files, ...fileList] : [...fileList];
      onChange(addedFiles);
    }
  };

  const removeFile = useCallback(
    async (fileIndex: number) => {
      const filesCopy = [...files];
      const updatedFiles = filesCopy.filter((_, index) => index !== fileIndex);
      setFiles(updatedFiles);
      onChange(updatedFiles);

      if (
        sectionType &&
        sectionType === "inquiry" &&
        "id" in files[fileIndex]
      ) {
        try {
          await deleteFileApi(files[fileIndex].id, "inquiry");
        } catch (error) {
          const message = handleError(error);
          toast.error(message);
        }
      }

      if (
        sectionType &&
        sectionType === "commodity" &&
        "id" in files[fileIndex]
      ) {
        try {
          await deleteFileApi(files[fileIndex].id, "commodity");
        } catch (error) {
          const message = handleError(error);
          toast.error(message);
        }
      }

      if (
        sectionType &&
        sectionType === "product" &&
        "id" in files[fileIndex]
      ) {
        try {
          await deleteFileApi(files[fileIndex].id, "product");
        } catch (error) {
          const message = handleError(error);
          toast.error(message);
        }
      }
    },
    [files, onChange, sectionType]
  );

  return (
    <div>
      <Input
        type="file"
        id={id}
        name={name}
        onChange={handleFileChange}
        disabled={disabled}
        onBlur={onBlur}
        className="hidden"
        multiple
      />
      <Label
        htmlFor={id}
        className={cn("cursor-pointer", buttonVariants({ variant: "outline" }))}
      >
        <FilePlus2Icon />
        {label}
      </Label>
      <div className="col-span-full my-3">
        {files &&
          files.length > 0 &&
          files.map((file, index) => {
            const size = file instanceof File && formatFileSize(file.size);
            const fileName = file instanceof File ? file.name : file.path;
            return (
              <div key={index} className="flex items-center gap-x-2">
                <span className="max-w-36 truncate text-xs text-primary">
                  {fileName}
                </span>
                {size && <span className="text-xs ">({size})</span>}
                <Button
                  onClick={() => removeFile(index)}
                  type="button"
                  variant="ghost"
                  className="p-2"
                >
                  <XIcon />
                </Button>
              </div>
            );
          })}
      </div>
    </div>
  );
}
