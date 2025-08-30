import AccountingCommentOptions from '@/features/accounting/components/accounting-comment-options';
import { toLocalDateString } from '@/shared/lib/utils';
import NumericalValue from '@/shared/components/ui/numerical-value';
import { IAccounting } from '../types/accounting.schema';
import { Card, CardContent, CardHeader } from '@/shared/components/ui/card';
import { ChartArea, DollarSign, Dot, Percent, Truck } from 'lucide-react';

interface IAccountingCommentItemProps {
  data: IAccounting;
}

export default function AccountingCommentItem({ data }: IAccountingCommentItemProps) {
  const {
    id,
    description,
    amount,
    doller_price,
    percent,
    price_transmission,
    company_price_transmission,
    created_at,
    final_price,
    tax_percent,
    sana_price,
  } = data;

  const specifications = [
    {
      label: 'قیمت واحد (دلار)',
      value: <NumericalValue value={amount} />,
      icon: <DollarSign size={12} />,
    },
    {
      label: 'نرخ ارز آزاد (ریال)',
      value: <NumericalValue value={doller_price} />,
      icon: <ChartArea size={12} />,
    },
    {
      label: 'درصد سود',
      value: <NumericalValue value={percent} />,
      icon: <Percent size={12} />,
    },
    {
      label: 'درصد مالیات',
      value: <NumericalValue value={tax_percent} />,
      icon: <Percent size={12} />,
    },
    {
      label: 'هزینه حمل ارسال کننده (ریال)',
      value: <NumericalValue value={price_transmission} />,
      icon: <Truck size={12} />,
    },
    {
      label: 'هزینه حمل شرکت تامین کننده در صورت وجود (ریال)',
      value: <NumericalValue value={company_price_transmission} />,
      icon: <Truck size={12} />,
    },
    {
      label: 'نرخ ارز ثنا (دلار)',
      value: <NumericalValue value={sana_price} />,
      icon: <Percent size={12} />,
    },
    {
      label: 'نتیجه نهایی',
      value: <NumericalValue value={final_price} />,
      icon: <Dot size={12} />,
    },
  ];

  return (
    <Card className="border shadow-none">
      <CardHeader>
        <div className="flex items-start justify-between gap-x-2">
          <p className="">تاریخ ایجاد: {toLocalDateString(created_at)}</p>
          <AccountingCommentOptions commentId={id} />
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-gray-700 leading-relaxed">{description}</p>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {specifications.map((spec, index) => (
            <div key={index} className="flex items-center gap-1 p-2 bg-muted/10 rounded">
              <span className="text-muted-foreground">{spec.icon}</span>
              <span className="text-muted-foreground">{spec.label}:</span>
              <span className="font-medium truncate">{spec.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
