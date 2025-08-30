'use client';

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form';
import { Path, UseFormReturn } from 'react-hook-form';
import FileUploader from './file-uploader';

interface FileUploaderFieldProps<T extends object> {
  form: UseFormReturn<T>;
  name: Path<T>;
  isRequired?: boolean;
  disabled?: boolean;
  label?: string;
  labelBtn?: string;
  sectionType?: 'commodity' | 'product' | 'inquiry';
}

const FileUploaderField = <T extends object>({
  form,
  name,
  isRequired = false,
  disabled = false,
  label,
  labelBtn = '',
  sectionType,
}: FileUploaderFieldProps<T>) => {
  return (
    <FormField
      control={form.control}
      name={name}
      disabled={disabled}
      render={({ field }) => (
        <FormItem>
          {label && (
            <FormLabel htmlFor={name}>
              <div className="flex items-center gap-2">
                {isRequired && <span className="text-red-500">*</span>}
                {label}
              </div>
            </FormLabel>
          )}
          <FormControl>
            <FileUploader
              sectionType={sectionType}
              initialFiles={field.value}
              onChange={field.onChange}
              label={labelBtn}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FileUploaderField;
