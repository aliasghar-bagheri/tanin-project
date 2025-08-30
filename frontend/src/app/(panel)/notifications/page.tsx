import { Metadata } from 'next';
import BackButton from '@/shared/components/ui/back-button';
import NotificationWrapper from '@/features/notification/components/notification-wrapper';
import ContainerSection from '@/shared/components/ui/container-section';

export const metadata: Metadata = {
  title: 'اعلان ها',
};

export default function NotificationsPage() {
  return (
    <ContainerSection className="space-y-5">
      <BackButton />
      <NotificationWrapper />
    </ContainerSection>
  );
}
