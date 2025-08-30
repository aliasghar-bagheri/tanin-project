'use client';

import Link from 'next/link';
import { IAccounting } from '../types/accounting.schema';
import AccountingCommentItem from './accounting-comment-item';
import { useAuth } from '@/features/auth/context/auth-context';
import { Button } from '@/shared/components/ui/button';
import { Binary, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';

interface IAccountingCommentListProps {
  accounting: IAccounting[];
  inquiryId: number;
  productId: number;
}

export default function AccountingCommentList({
  accounting,
  inquiryId,
  productId,
}: IAccountingCommentListProps) {
  const { user } = useAuth();

  const hasAccess = user?.roles !== 'business_expert';

  const accountingIsExist = accounting && accounting.length > 0;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Binary size={18} className="text-primary" />
            <CardTitle className="text-lg">بخش حسابداری</CardTitle>
          </div>
          {hasAccess && !accountingIsExist && (
            <Link href={`/inquiries/${inquiryId}/${productId}/accounting/create`}>
              <Button size="sm">
                <Plus />
                ایجاد فرم حسابداری
              </Button>
            </Link>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {accountingIsExist ? (
          accounting.map((accounting) => (
            <AccountingCommentItem key={accounting.id} data={accounting} />
          ))
        ) : (
          <p>فرم حسابداری برای این ثبت نشده است</p>
        )}
      </CardContent>
    </Card>
  );
}
