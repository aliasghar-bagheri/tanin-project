import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { IProductDetail } from '../types/inquiry-product.schema';
import ProductBodyDetails from './product-body-details';
import ProductDetailsHeader from './product-details-header';
import { CalendarDays, Package } from 'lucide-react';
import { toLocalDateString } from '@/shared/lib/utils';
import { Separator } from '@/shared/components/ui/separator';
import ProductActionButtons from './product-action-buttons';

interface IProductDetailsProps {
  productDetails: IProductDetail;
}

export default function ProductDetails({ productDetails }: IProductDetailsProps) {
  const { id, attached, persian_name, inquiry_id, created_at } = productDetails;

  const productFiles = [
    {
      productId: id,
      productName: persian_name,
      files: attached.map((file) => file.path),
    },
  ];

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5 border-b">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3 flex-1">
            <div className="flex items-center gap-2">
              <Package size={20} className="text-primary" />
              <CardTitle className="text-xl font-bold text-foreground leading-relaxed">
                {persian_name}
              </CardTitle>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CalendarDays size={16} />
              <span>تاریخ ایجاد: {toLocalDateString(created_at)}</span>
            </div>
          </div>
          <div className="flex-shrink-0">
            <ProductActionButtons inquiryId={inquiry_id} productFiles={productFiles} />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ProductDetailsHeader
          company={productDetails.company}
          lastAnswer={productDetails.last_answer}
        />
        <Separator />
        <ProductBodyDetails productDetail={productDetails} />
      </CardContent>
    </Card>
  );
}
