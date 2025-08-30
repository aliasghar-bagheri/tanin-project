import { recentUsersColumns } from './columns';
import { cookies } from 'next/headers';
import { setCookieOnReq } from '@/shared/lib/utils';
import { getRecentUsersApi } from '../services/dashboard.service';
import queryString from 'query-string';
import { LIMIT_DASHBOARD_RECENT_USERS } from '@/features/dashboard/constants';
import { DataTable } from '@/shared/components/ui/data-table';

export default async function RecentUsersTable() {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const queries = queryString.stringify({ per_page: LIMIT_DASHBOARD_RECENT_USERS });

  const recentUsers = await getRecentUsersApi({ options, queries });

  return <DataTable columns={recentUsersColumns} data={recentUsers} />;
}
