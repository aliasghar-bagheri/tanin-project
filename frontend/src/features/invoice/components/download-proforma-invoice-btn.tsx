import { Button } from '@/shared/components/ui/button';
import { Download } from 'lucide-react';

export default function DownloadProformaInvoiceBtn() {
  return (
    <Button size="sm" variant="outline">
      <Download />
      دانلود پیش فاکتور
    </Button>
  );
}
