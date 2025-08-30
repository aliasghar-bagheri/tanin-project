import FileManager from '@/shared/components/file-manager';
import { Button } from '@/shared/components/ui/button';
import { SquarePen } from 'lucide-react';
import Link from 'next/link';

interface IProductActionButtonsProps {
  inquiryId: number;
  productFiles: { productId: number; productName: string; files: string[] }[];
}

export default function ProductActionButtons({
  inquiryId,
  productFiles,
}: IProductActionButtonsProps) {
  return (
    <div className="flex items-center gap-3">
      <FileManager productFiles={productFiles} labelButton="پیوست های کالا" />
      <Link href={`/inquiries/edit/${inquiryId}`}>
        <Button variant="secondary" className="gap-2">
          <SquarePen size={16} />
          ویرایش کالا
        </Button>
      </Link>
    </div>
  );
}
