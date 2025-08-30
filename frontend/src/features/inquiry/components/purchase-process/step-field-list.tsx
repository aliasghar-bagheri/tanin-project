'use client';

import { IStepData } from '../../types/purchase-process.schema';
import { Checkbox } from '@/shared/components/ui/checkbox';
import { Button } from '@/shared/components/ui/button';
import { Textarea } from '@/shared/components/ui/textarea';
import UserTraceTooltip from './user-trace-tooltip';
import { Check, MessageSquare } from 'lucide-react';
import { useStepItemManger } from '../../hooks/usePurchaseProcess';
import FileManagerUploader from '@/shared/components/ui/file-manager-uploader';

interface StepFieldListProps {
  stepNumber: number;
  currentStepData: IStepData[];
}

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

export function StepFieldList({ stepNumber, currentStepData }: StepFieldListProps) {
  const {
    state,
    toggleCheckbox,
    updateTempDescription,
    toggleEditingDescription,
    isDeleting,
    isUploading,
    handleFileUpload,
    handleFileDelete,
    saveChanges,
    isUpdating,
    cancelChange,
  } = useStepItemManger(currentStepData);

  const stepExistFileIdex = currentStepData.findIndex(
    (data) => Array.isArray(data.file_links) && Array.isArray(data.file_urls)
  );

  const currentStepWithFiles = currentStepData[stepExistFileIdex === -1 ? 0 : stepExistFileIdex];

  return (
    <div className="space-y-4">
      <FileManagerUploader
        id={`file-manager-step-${stepNumber}`}
        files={currentStepWithFiles?.file_links}
        triggerLabel="آپلود پیوست"
        onFileUpload={(files) =>
          handleFileUpload(files, stepExistFileIdex === -1 ? 0 : stepExistFileIdex)
        }
        onFileDelete={(fileUrl) => handleFileDelete(fileUrl, currentStepWithFiles.id)}
        label={`مدیریت فایل ها برای مرحله ${stepNumber}`}
        disabled={isUploading || isDeleting}
        maxFileSize={MAX_FILE_SIZE}
        requestForDownload={`/process-buys/${currentStepWithFiles.id}/download-file/`}
        purchaseProcessId={currentStepWithFiles.id}
      />
      {currentStepData.map((stepData) => {
        const itemState = state.find((item) => item.id === stepData.id);
        const isCompleted = itemState?.is_complete === 'true' || stepData.is_complete === 'true';
        const isEditingDescription = itemState?.isEditingDescription || false;
        const tempDescription = itemState?.tempDescription || stepData.description;

        return (
          <div key={stepData.id} className="space-y-3 flex flex-col">
            <div className="flex">
              {stepData.user && (
                <UserTraceTooltip userName={stepData.user.name} updatedAt={stepData.updated_at} />
              )}
              <div className="flex items-start flex-1 w-full space-x-reverse p-3 rounded-lg border bg-gray-50">
                <Checkbox
                  id={`${stepNumber}-${stepData.id}`}
                  checked={isCompleted}
                  onCheckedChange={(checked) => {
                    toggleCheckbox(stepData.id, checked ? 'true' : 'false');
                  }}
                  disabled={isUpdating}
                  className="mt-1 ml-2"
                />
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor={`${stepNumber}-${stepData.id}`}
                      className="font-medium cursor-pointer">
                      {stepData.name}
                    </label>
                    {isCompleted && !isEditingDescription && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleEditingDescription(stepData.id, true)}
                        disabled={isUpdating}
                        className="text-xs h-6 px-2">
                        <MessageSquare className="h-3 w-3 ml-1" />
                        ویرایش توضیحات
                      </Button>
                    )}
                  </div>
                  {stepData.description && isCompleted && (
                    <div className="text-sm text-gray-600 bg-white p-2 rounded border">
                      <strong>توضیحات:</strong>
                      <span className="mr-1">{stepData.description}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {isEditingDescription && (
              <div className="mr-6 space-y-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <label className="text-xs font-medium text-blue-900 persian-text block mb-2">
                  توضیحات برای {stepData.name}:
                </label>
                <Textarea
                  value={tempDescription || ''}
                  onChange={(e) => updateTempDescription(stepData.id, e.target.value)}
                  placeholder="توضیحات را وارد کنید..."
                  className="min-h-[80px]"
                  dir="rtl"
                />
                <div className="flex space-x-2 space-x-reverse">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => cancelChange(stepData.id)}
                    disabled={isUpdating}>
                    لغو
                  </Button>
                  <Button size="sm" onClick={() => saveChanges(stepData.id)} disabled={isUpdating}>
                    <Check className="h-3 w-3 ml-1" />
                    ذخیره توضیحات
                  </Button>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
