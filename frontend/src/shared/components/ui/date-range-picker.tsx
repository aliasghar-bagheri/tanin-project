'use client';

import dynamic from 'next/dynamic';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import { DateObject } from 'react-multi-date-picker';
import { Label } from './label';
import TimePicker from 'react-multi-date-picker/plugins/time_picker';
import { Button } from './button';
import { Skeleton } from './skeleton';

const DatePicker = dynamic(() => import('react-multi-date-picker'), {
  ssr: false,
  loading: () => <Skeleton className="h-10 w-52" />,
});

interface DateRangePickerProps {
  startDateLabel?: string;
  endDateLabel?: string;
  startDateName?: string;
  endDateName?: string;
  includeTime?: boolean;
}

export default function DateRangePicker({
  startDateLabel = 'از تاریخ',
  endDateLabel = 'تا تاریخ',
  startDateName = 'startData',
  endDateName = 'endDate',
  includeTime = false,
}: DateRangePickerProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const startDateParam = searchParams.get(startDateName);
  const endDateParam = searchParams.get(endDateName);

  const [startDate, setStartDate] = useState<DateObject | null>(null);
  const [endDate, setEndDate] = useState<DateObject | null>(null);

  const formatDateToISOString = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    if (includeTime) {
      const hours = String(date.getHours()).padStart(2, '0');
      const minutes = String(date.getMinutes()).padStart(2, '0');
      const seconds = String(date.getSeconds()).padStart(2, '0');
      return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
    }

    return `${year}-${month}-${day}`;
  };

  useEffect(() => {
    if (startDateParam) {
      try {
        const date = new Date(startDateParam);
        if (!isNaN(date.getTime())) {
          setStartDate(
            new DateObject({
              calendar: persian,
              locale: persian_fa,
              date: date,
            })
          );
        }
      } catch (e) {
        console.error('Invalid start date in URL', e);
      }
    }

    if (endDateParam) {
      try {
        const date = new Date(endDateParam);
        if (!isNaN(date.getTime())) {
          setEndDate(
            new DateObject({
              calendar: persian,
              locale: persian_fa,
              date: date,
            })
          );
        }
      } catch (e) {
        console.error('Invalid end date in URL', e);
      }
    }
  }, []);

  const updateUrlWithFilters = (start: DateObject | null, end: DateObject | null) => {
    const params = new URLSearchParams(searchParams.toString());

    if (start) {
      const gregorianStartDate = start.toDate();
      params.set(startDateName, formatDateToISOString(gregorianStartDate));
    } else {
      params.delete(startDateName);
    }

    if (end) {
      const gregorianEndDate = end.toDate();
      params.set(endDateName, formatDateToISOString(gregorianEndDate));
    } else {
      params.delete(endDateName);
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex items-end gap-x-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor="startDate" className="text-sm font-medium">
          {startDateLabel}
        </Label>
        <DatePicker
          value={startDate}
          onChange={(date: DateObject | null) => setStartDate(date)}
          calendar={persian}
          locale={persian_fa}
          editable={false}
          format={includeTime ? 'YYYY/MM/DD HH:mm:ss' : 'YYYY/MM/DD'}
          plugins={includeTime ? [<TimePicker key="time-picker" position="bottom" />] : []}
          inputClass="h-10 rounded-md border w-full border-input bg-background px-4 py-3 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="endDate" className="text-sm font-medium">
          {endDateLabel}
        </Label>
        <DatePicker
          value={endDate}
          onChange={(date: DateObject | null) => setEndDate(date)}
          calendar={persian}
          locale={persian_fa}
          editable={false}
          format={includeTime ? 'YYYY/MM/DD HH:mm:ss' : 'YYYY/MM/DD'}
          plugins={includeTime ? [<TimePicker key="time-picker" position="bottom" />] : []}
          inputClass="h-10 rounded-md border w-full border-input bg-background px-4 py-3 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
        />
      </div>
      <Button
        disabled={!startDate && !endDate}
        onClick={() => updateUrlWithFilters(startDate, endDate)}>
        اعمال تاریخ
      </Button>
    </div>
  );
}
