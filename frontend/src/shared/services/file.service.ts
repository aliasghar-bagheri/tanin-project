import { http } from '@/config/axios';
import { toast } from 'sonner';

export async function downloadFile(path: string, requestUrl?: string): Promise<void> {
  const url = `${process.env.NEXT_PUBLIC_BASE_URL}${requestUrl}${encodeURIComponent(path)}`;

  // First check if file exists
  const response = await fetch(url, {
    method: 'HEAD',
    credentials: 'include',
  });
  if (!response.ok) {
    if (response.status === 404) {
      toast.error('فایل مورد نظر یافت نشد');
      return;
    }
    toast.error('خطا در دانلود فایل');
    return;
  }

  // Create a temporary iframe to handle the download
  const iframe = document.createElement('iframe');
  iframe.style.display = 'none';
  iframe.src = url;

  document.body.appendChild(iframe);

  setTimeout(() => {
    if (document.body.contains(iframe)) {
      document.body.removeChild(iframe);
    }
  }, 1000);
}

// delete file from inquiry, commodity or product
export async function deleteFileApi(
  fileId: string | number,
  fileType: 'inquiry' | 'commodity' | 'product'
) {
  if (fileType === 'inquiry') {
    return http
      .post('/inquery/delete_inquiry_file', { inquiry_file_id: fileId })
      .then(({ data }) => data);
  }
  if (fileType === 'commodity') {
    return http
      .post('/inquery/delete_commodity_file', { file_commodity_id: fileId })
      .then(({ data }) => data);
  }
  if (fileType === 'product') {
    return http.post('/inquery/delete_attached', { id: fileId }).then(({ data }) => data);
  }
}
