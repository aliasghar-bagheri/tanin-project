import { Badge } from '@/shared/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import NumericalValue from '@/shared/components/ui/numerical-value';
import { toLocalDateString, toPersianUserRole } from '@/shared/lib/utils';
import { IInquiryCommodity } from '@/shared/types';
import Link from 'next/link';

export default function InquiryProductItem({
  inquiryProduct,
  inquiryId,
}: {
  inquiryProduct: IInquiryCommodity;
  inquiryId: string;
}) {
  const { id, persian_name, tecnical_code, answer_count, accept_amount, last_answer } =
    inquiryProduct;

  return (
    <Link href={`/inquiries/${inquiryId}/${id}`}>
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">{persian_name}</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="w-full space-y-7 *:border-b">
            <li className="flex items-center justify-between">
              <p className="text-sm text-gray-600">کد فنی:</p>
              <p className="text-sm text-gray-800">{tecnical_code}</p>
            </li>
            <li className="flex items-center justify-between">
              <p className="text-sm text-gray-600">تعداد پاسخ دریافتی:</p>
              <p className="text-sm text-gray-800">{answer_count}</p>
            </li>
            {last_answer ? (
              <>
                <li className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">فرد ثبت کننده پاسخ:</p>
                  <div className="text-sm text-gray-800 flex gap-2">
                    <p>{last_answer.name}</p>
                    <Badge variant="outline">{toPersianUserRole(last_answer.roles)}</Badge>
                  </div>
                </li>
                <li className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">زمان ثبت پاسخ:</p>
                  <p>
                    {toLocalDateString(last_answer.last_time, {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </li>
              </>
            ) : (
              <li className="flex items-center justify-between">
                <p className="text-sm text-gray-600">آخرین پاسخ:</p>
                <p className="text-sm text-gray-800">ندارد</p>
              </li>
            )}

            <li className="flex items-center justify-between">
              <p className="text-sm text-gray-600">قیمت تایید شده:</p>
              <NumericalValue value={accept_amount} className="text-sm text-gray-800" />
            </li>
          </ul>
        </CardContent>
      </Card>
    </Link>
  );
}
