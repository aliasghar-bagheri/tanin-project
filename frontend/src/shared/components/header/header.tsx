import Profile from '@/features/auth/components/profile';
import DailyCalendar from '@/features/dashboard/components/daily-calendar';
import Notifications from './notifications';
export default function Header() {
  return (
    <header className="w-full flex max-h-screen items-center justify-between py-3 px-5 gap-x-5">
      <DailyCalendar />
      <div className="flex items-center gap-x-3">
        <Notifications />
        <Profile />
      </div>
    </header>
  );
}
