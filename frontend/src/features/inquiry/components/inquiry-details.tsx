import {
  formatNumberWithCommas,
  toLocalDateString,
  toPersianInquiryStatus,
} from '@/shared/lib/utils';
import FileManager from '@/shared/components/file-manager';
import { Badge } from '@/shared/components/ui/badge';
import { InquiryStatus } from '@/shared/types';
import { IInquiryDetails } from '../types/inquiry.schema';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Building, Calendar, Edit, FileSpreadsheet, IdCard } from 'lucide-react';
import { memo } from 'react';
import Link from 'next/link';
import { Button } from '@/shared/components/ui/button';

interface InquiryDetailsProps {
  inquiry: IInquiryDetails['inquiry'];
}

const InquiryDetails = ({ inquiry }: InquiryDetailsProps) => {
  const {
    id,
    status,
    expire_date_time,
    description,
    companies,
    value_of_inquiry,
    number,
    commodity,
    inquiry_file,
    created_at,
  } = inquiry;

  const files = {
    inquiryFiles:
      inquiry_file?.map((file) => ({
        id: file.id,
        url: file.path,
        name: file.path.split('/').pop() || '',
      })) || [],
    productFiles: commodity.map((product) => ({
      productId: product.id,
      productName: product.persian_name.split('/').pop() || '',
      files: product.file_commodity?.map((file) => file.path) || [],
    })),
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Building />
            {companies.name}
            <Badge
              className="mr-2"
              variant={
                status === InquiryStatus.under_review
                  ? 'warning'
                  : status === InquiryStatus.rejected
                  ? 'destructive'
                  : status === InquiryStatus.purchased
                  ? 'success'
                  : 'outline'
              }>
              {toPersianInquiryStatus(status)}
            </Badge>
          </CardTitle>
          <div className="flex items-center gap-2">
            <Link href={`/inquiries/${id}/proforma-invoice`}>
              <Button variant="secondary" size="sm">
                <FileSpreadsheet />
                پیش فاکتور
              </Button>
            </Link>
            <Link href={`/inquiries/edit/${id}`}>
              <Button variant="secondary" size="sm">
                <Edit />
                ویرایش استعلام
              </Button>
            </Link>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-3 flex-wrap">
          <Badge variant="outline">
            <IdCard className="size-4 ml-2" />
            شماره استعلام: {number}
          </Badge>

          <Badge variant="outline">
            <Calendar className="size-4 ml-2" />
            تاریخ ایجاد:{' '}
            {toLocalDateString(created_at, {
              hour: '2-digit',
              minute: '2-digit',
            })}{' '}
            - تاریخ پایان:
            {toLocalDateString(expire_date_time, {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Badge>
        </div>
        <div className="flex items-center justify-between">
          <FileManager
            inquiryFiles={files.inquiryFiles}
            productFiles={files.productFiles}
            labelButton="فایل ها"
          />
          <p className=" mr-auto text-2xl text-gray-600">
            {formatNumberWithCommas(value_of_inquiry)} $
          </p>
        </div>
        <details className="cursor-pointer text-base">
          <summary>شرح استعلام</summary>
          <p className="pr-2 pt-2">{description}</p>
        </details>
      </CardContent>
    </Card>
  );
};

export default memo(InquiryDetails);
