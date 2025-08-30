import ProductCommentItem from './product-comment-item';
import { type ProductCommentsList } from '../types/inquiry-product.schema';
import Link from 'next/link';
import { Button } from '@/shared/components/ui/button';
import { MessageSquarePlus, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import CommentReplyThread from './comment-reply-thread';

interface IProductCommentsListProps {
  commodityAnswers: ProductCommentsList['commodity_answers'];
  inquiryId: ProductCommentsList['inquiry_id'];
  productId: number;
}

export default function ProductCommentsList({
  commodityAnswers,
  inquiryId,
  productId,
}: IProductCommentsListProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquarePlus size={18} className="text-primary" />
            <CardTitle className="text-lg">کالاهای واحد بازرگانی</CardTitle>
          </div>
          <Link href={`/inquiries/${inquiryId}/${productId}/product-answers/create`}>
            <Button size="sm">
              <Plus size={14} />
              فرم ایجاد کالا
            </Button>
          </Link>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4 max-h-[600px] overflow-y-auto">
          {commodityAnswers && commodityAnswers.length > 0 ? (
            commodityAnswers.map((comment, index) => (
              <div key={comment.id}>
                <ProductCommentItem comment={comment} inquiryId={inquiryId} productId={productId} />

                {comment.comments_answers.length > 0 && (
                  <div className="mt-2 mr-4">
                    <CommentReplyThread replies={comment.comments_answers} inquiryId={inquiryId} />
                  </div>
                )}

                {index < commodityAnswers.length - 1 && <hr className="my-4 border-muted" />}
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <MessageSquarePlus size={32} className="mx-auto text-muted-foreground mb-2" />
              <p className="text-muted-foreground text-sm">نظری وجود ندارد</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
