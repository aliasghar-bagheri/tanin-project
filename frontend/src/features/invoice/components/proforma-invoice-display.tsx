import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { memo } from 'react';
import { IProformaInvoice } from '../types/invoice.schema';

interface IProformaInfoDispalyProps {
  proformaInvoice: IProformaInvoice[];
}

const ProformaInfoDisplay = ({ proformaInvoice }: IProformaInfoDispalyProps) => {
  return proformaInvoice.map((item) => (
    <Card key={item.id}>
      <CardHeader>
        <CardTitle>{item.id}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-4">
        <p>تعداد: {item.count}</p>
        <p>واحد: {item.unit}</p>
        <p>مبلغ کل: {item.amount}</p>
        <p>مبلغ تخفیف: {item.discount_amount}</p>
        <p>مالیات: {item.tax}</p>
        <p>جمع کل: {item.total_amount}</p>
      </CardContent>
    </Card>
  ));
};

export default memo(ProformaInfoDisplay);
