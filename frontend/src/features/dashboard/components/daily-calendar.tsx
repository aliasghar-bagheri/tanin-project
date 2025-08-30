'use client';
import { toLocalDateString } from '@/shared/lib/utils';
import { CalendarIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function DailyCalendar() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-x-2">
      <CalendarIcon size={16} />
      <p className="text-sm text-gray-600" suppressHydrationWarning>
        {toLocalDateString(currentTime.toISOString(), { weekday: 'long' })} -
        {currentTime.toLocaleString('fa-IR', {
          minute: '2-digit',
          hour: 'numeric',
          second: '2-digit',
          timeZoneName: 'long',
        })}
      </p>
    </div>
  );
}
