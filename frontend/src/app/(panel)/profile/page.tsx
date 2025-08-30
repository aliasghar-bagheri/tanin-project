import ProfileFormWrapper from '@/features/auth/components/profile-form-wrapper';
import { Button } from '@/shared/components/ui/button';
import ContainerSection from '@/shared/components/ui/container-section';
import { ArrowRightIcon } from 'lucide-react';
import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'پروفایل',
};

export default function ProfilePage() {
  return (
    <ContainerSection className="space-y-5">
      <Link href="/">
        <Button variant="ghost" className="text-xl [&_svg]:size-5 font-medium">
          <ArrowRightIcon />
          حساب کاربری
        </Button>
      </Link>
      <div className="py-7 px-14 bg-white rounded-lg">
        <ProfileFormWrapper />
      </div>
    </ContainerSection>
  );
}
