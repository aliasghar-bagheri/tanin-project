import { isPreviewable } from '@/shared/lib/utils';
import { FilePreview } from './file-preview';
import FileDownloadButton from './file-download-button';

interface FileViewwerProps {
  fileUrl: string;
  fileName?: string;
}

export default function FileViewer({ fileUrl, fileName = '' }: FileViewwerProps) {
  const previewable = isPreviewable(fileName);

  return (
    <div className="flex items-center gap-2">
      {previewable && <FilePreview fileUrl={fileUrl} fileName={fileName} />}
      <FileDownloadButton fileUrl={fileUrl} />
    </div>
  );
}
