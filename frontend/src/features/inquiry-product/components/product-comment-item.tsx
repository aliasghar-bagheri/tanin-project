import { toLocalDateString } from '@/shared/lib/utils';
import { ProductComment } from '../types/inquiry-product.schema';
import { Card, CardContent, CardHeader } from '@/shared/components/ui/card';
import { Calendar, FileText, Users } from 'lucide-react';
import CommentSpecificationGrid from './comment-specification-grid';
import PriceDisplayCard from './price-display-card';
import ProductApprovalBtn from './product-approval-btn';
import ProductAnswerActionsMenu from './product-answer-actions-menu';
import CommentDialog from './comment-dialog';
import FileManager from '@/shared/components/file-manager';

interface IProductCommentItemProps {
  comment: ProductComment;
  inquiryId: number;
  productId: number;
}

export default function ProductCommentItem({ comment, inquiryId }: IProductCommentItemProps) {
  const {
    id,
    currency_unit,
    created_at,
    user_name,
    description,
    match,
    duration_receipt,
    builder_contry,
    builder_price,
    offer_brand,
    offer_name_english,
    offer_name_persian,
    count,
    commodity_code,
    purchase_country,
    approved,
  } = comment;

  const specifications = {
    offer_name_persian,
    offer_name_english,
    offer_brand,
    builder_contry,
    count,
    commodity_code,
    match,
    purchase_country,
    duration_receipt,
  };

  const productFiles = [
    {
      productId: id,
      productName: offer_name_persian,
      files: comment.commodity_answer_path?.map((file) => file.path) || [],
    },
  ];

  return (
    <Card className="border shadow-none">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm">
              <Users size={14} className="text-muted-foreground" />
              <span className="font-medium">{user_name}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar size={12} />
              <span>
                {toLocalDateString(created_at, {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CommentDialog type="CREATE" answerId={id} inquiryId={inquiryId} />
            <ProductAnswerActionsMenu commentId={id} />
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-3">
        {/* Compact Description */}
        <div className="bg-muted/20 rounded p-3">
          <p className="text-sm leading-relaxed">{description}</p>
        </div>

        {/* Compact Specifications */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <FileText size={14} />
            <h4 className="text-sm font-medium">مشخصات</h4>
          </div>
          <CommentSpecificationGrid specifications={specifications} />
        </div>

        {/* Compact Price and Files */}
        <FileManager productFiles={productFiles} />
        <div className="flex items-center justify-between pt-2 border-t">
          <PriceDisplayCard amount={builder_price} currency={currency_unit} />
          <ProductApprovalBtn approved={approved} answerId={id} />
        </div>
      </CardContent>
    </Card>
  );
}
