import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { IInquiryDetails } from '../types/inquiry.schema';
import { Badge } from '@/shared/components/ui/badge';
import InquiryAccessSettingBtn from './inquiry-access-setting-btn';
import Link from 'next/link';

interface IInquriyAccessProps {
  usersInquiry: IInquiryDetails['users_inquiry'];
  inquiryId: string;
}

export default function InquiryAccess({ usersInquiry, inquiryId }: IInquriyAccessProps) {
  return (
    <Card className="mt-3">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>افراد حاظر در استعلام</CardTitle>
          <InquiryAccessSettingBtn inquiryId={inquiryId} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          {usersInquiry && usersInquiry.length > 0 ? (
            usersInquiry.map((user) => (
              <Link key={user.user_id} href={`/users/${user.user_id}`}>
                <Badge variant="default">{user.user_name}</Badge>
              </Link>
            ))
          ) : (
            <p className="text-gray-700 text-sm">در حال حاضر به کاربری دسترسی داده نشده است</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
