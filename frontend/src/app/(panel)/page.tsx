import { getUserApi } from '@/features/auth/services/auth.service';
import AdminDashboard from '@/features/dashboard/components/admin-dashboard';
import UserDashboard from '@/features/dashboard/components/user-dashboard';
import ContainerSection from '@/shared/components/ui/container-section';
import { setCookieOnReq } from '@/shared/lib/utils';
import { cookies } from 'next/headers';

export default async function DashboardPage() {
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const user = await getUserApi({ options });

  return (
    <ContainerSection className="space-y-10">
      <h1 className="text-2xl font-semibold">داشبورد</h1>
      {user ? (
        user.roles === 'general_manager' || user.roles === 'business_manager' ? (
          <AdminDashboard />
        ) : (
          <UserDashboard />
        )
      ) : null}
    </ContainerSection>
  );
}
