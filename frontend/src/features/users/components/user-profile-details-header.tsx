import ProfileCard from '@/components/profile/user-profile';
import { Button } from '@/shared/components/ui/button';
import { ArrowRightIcon } from 'lucide-react';
import Link from 'next/link';

interface IUserProfileDetailsHeaderProps {
  name: string;
  profile: string;
  workingHour: string;
}

export default function UserProfileDetailsHeader({
  name,
  profile,
  workingHour,
}: IUserProfileDetailsHeaderProps) {
  return (
    <>
      <Link className="my-3" href="/users">
        <Button variant="ghost" className="text-xl [&_svg]:size-5 font-medium">
          <ArrowRightIcon />
          پروفایل
        </Button>
      </Link>

      <ProfileCard name={name} avatarUrl={profile}>
        <span className="flex items-center gap-x-1 text-xs font-semibold text-gray-600">
          نوع همکاری : {workingHour}
        </span>
      </ProfileCard>
    </>
  );
}
