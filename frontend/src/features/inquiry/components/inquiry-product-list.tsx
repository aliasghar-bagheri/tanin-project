import { IInquiryCommodity } from '@/shared/types';
import InquiryProductItem from './inquiry-product-item';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { ScrollArea } from '@/shared/components/ui/scroll-area';

interface IInquiryProductListProps {
  inquiryProductList: IInquiryCommodity[];
  inquiryId: string;
}

export default function InquiryProductList({
  inquiryProductList,
  inquiryId,
}: IInquiryProductListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>کالاهای استعلام</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea>
          {inquiryProductList &&
            inquiryProductList.length > 0 &&
            inquiryProductList.map((product) => (
              <InquiryProductItem key={product.id} inquiryId={inquiryId} inquiryProduct={product} />
            ))}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
