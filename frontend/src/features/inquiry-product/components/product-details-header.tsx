import { toLocalDateString } from '@/shared/lib/utils';
import { IProductDetailHeader } from '../types/inquiry-product.schema';
import { CalendarDays, UserRound } from 'lucide-react';
import InquiryStatusBadge from '@/features/inquiry/components/inquiry-status-badge';
import { Separator } from '@/shared/components/ui/separator';

interface IProductDetailsHeader {
  lastAnswer: IProductDetailHeader['last_answer'];
  company?: IProductDetailHeader['company'];
}

export default function ProductDetailsHeader({ lastAnswer, company }: IProductDetailsHeader) {
  const isExpired = company?.expire_date_time && new Date(company.expire_date_time) < new Date();

  return (
    <div className="bg-muted/30 rounded-lg p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h6 className="text-base font-semibold text-foreground flex items-center gap-2">
          <CalendarDays size={18} className="text-muted-foreground" />
          وضعیت استعلام
        </h6>
        <InquiryStatusBadge
          status={isExpired ? 'منقضی شده' : 'معتبر'}
          type={isExpired ? 'warning' : 'success'}
        />
      </div>
      <Separator />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">تاریخ پایان استعلام</p>
          <p className="text-sm font-medium text-muted-foreground">
            {company?.expire_date_time
              ? toLocalDateString(company.expire_date_time, {
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : 'ندارد'}
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            <UserRound size={14} />
            فرد اقدام کننده
          </p>
          <p className="text-sm font-medium text-foreground">{lastAnswer?.user_name || 'ندارد'}</p>
        </div>
      </div>
      {lastAnswer?.created_at && (
        <div className="pt-2 border-t border-border/50">
          <p className="text-xs text-muted-foreground">
            آخرین اقدام:
            {toLocalDateString(lastAnswer.created_at, {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
      )}
    </div>
  );
}
