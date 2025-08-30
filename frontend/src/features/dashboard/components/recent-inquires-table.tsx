import { inquiriesColumns } from '@/features/inquiry/components/columns';
import { getAllInquiriesApi } from '@/features/inquiry/services/inquiry.service';
import { DataTable } from '@/shared/components/ui/data-table';
import { LIMIT_DASHBOARD_RECENT_INQUIRIES } from '@/features/dashboard/constants';
import { setCookieOnReq } from '@/shared/lib/utils';
import { cookies } from 'next/headers';
import queryString from 'query-string';

export default async function RecentInquiresTable() {
  const cookie = await cookies();

  const options = setCookieOnReq(cookie);

  const queries = queryString.stringify({ per_page: LIMIT_DASHBOARD_RECENT_INQUIRIES });

  const inquiries = await getAllInquiriesApi({ queries, options });

  return <DataTable columns={inquiriesColumns} data={inquiries?.inquiry || []} />;
}
