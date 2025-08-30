import { memo } from 'react';
import { IProductCommentAnswer } from '../types/inquiry-product.schema';
import { Users } from 'lucide-react';
import { toLocalDateString } from '@/shared/lib/utils';
import ProductSubCommentOptions from './answer/product-sub-comment-options';

interface ICommentReplyThreadProps {
  replies: IProductCommentAnswer[];
  inquiryId: number;
  className?: string;
}

const CommentReplyThread = ({ replies, inquiryId, className = '' }: ICommentReplyThreadProps) => {
  if (!replies || replies.length === 0) return null;

  return (
    <div className={`space-y-2 ${className}`}>
      {replies.map((reply, index) => (
        <div key={index} className="bg-muted/20 border-r-2 border-muted p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-xs">
              <Users size={12} className="text-muted-foreground" />
              <span className="font-medium">{reply.user_name}</span>
              {reply.created_at && (
                <span className="text-muted-foreground">
                  {toLocalDateString(reply.created_at, {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              )}
            </div>
            <ProductSubCommentOptions
              answerId={reply.answer_id}
              inquiryId={inquiryId}
              subCommentId={reply.comment_id}
            />
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">{reply.description}</p>
        </div>
      ))}
    </div>
  );
};

export default memo(CommentReplyThread);
