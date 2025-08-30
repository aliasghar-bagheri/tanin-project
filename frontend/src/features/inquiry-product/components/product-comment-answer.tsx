import ProductSubCommentOptions from '@/features/inquiry-product/components/answer/product-sub-comment-options';
import { IProductCommentAnswer } from '../types/inquiry-product.schema';

interface IProductCommentAnswerProps {
  answer: IProductCommentAnswer;
  inquiryId: string | number;
}

export default function ProductCommentAnswer({ answer, inquiryId }: IProductCommentAnswerProps) {
  const { answer_id, comment_id, description } = answer;

  return (
    <div className="border rounded-lg border-border p-10 space-y-3">
      <div className="flex items-start justify-between gap-x-2">
        <div className="flex items-center">
          <ProductSubCommentOptions
            subCommentId={comment_id}
            inquiryId={inquiryId}
            answerId={answer_id}
          />
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-gray-700 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
