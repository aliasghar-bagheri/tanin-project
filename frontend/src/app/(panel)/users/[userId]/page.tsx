import { Metadata } from 'next';
import { cookies } from 'next/headers';
import { setCookieOnReq } from '@/shared/lib/utils';
import { notFound } from 'next/navigation';
import queryString from 'query-string';
import UserInquiriesList from '@/features/users/components/user-inquiries-list';
import UserProfileDetailsHeader from '@/features/users/components/user-profile-details-header';
import { getUserByIdApi } from '@/features/auth/services/auth.service';
import ContainerSection from '@/shared/components/ui/container-section';

export const metadata: Metadata = {
  title: 'صفحه ی جزئیات کاربر',
};

export default async function UserProfileDetailsPage(props: {
  searchParams: Promise<{ [key: string]: string }>;
  params: Promise<{ userId: string }>;
}) {
  const { params, searchParams } = props;
  const userId = (await params).userId;
  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const user = await getUserByIdApi(userId, options);

  if (!user) notFound();

  const query = await searchParams;
  const queries = queryString.stringify(query);

  return (
    <ContainerSection className="space-y-3">
      <UserProfileDetailsHeader
        name={user.name}
        profile={user.profile}
        workingHour={user.working_hour}
      />
      <UserInquiriesList userId={userId} queries={queries} />
    </ContainerSection>
  );
}
