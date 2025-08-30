'use client';

import DatePicker from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import { useRouter, useSearchParams } from 'next/navigation';
import DateObject from 'react-date-object';
import { QueryKeysToDelete } from '../constants';

export default function DatePickerSelector() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const dateParamValue = searchParams.get('date');

  const handleChange = (dateValue: DateObject | null) => {
    if (!dateValue) return;

    const params = new URLSearchParams(searchParams.toString());

    QueryKeysToDelete.forEach((key) => params.delete(key));

    const gregorianDate = new DateObject(dateValue).toDate();
    const startYear = gregorianDate.getFullYear();
    const endYear = startYear + 1;

    if (dateValue && new Date().getFullYear() >= endYear) {
      params.set('start_date', startYear.toString());
      params.set('end_date', endYear.toString());
    }
    if (dateValue) {
      params.set('start_date', startYear.toString());
    } else {
      params.delete('start_date');
      params.delete('end_date');
    }

    router.push(`?${params.toString()}`);
  };

  return (
    <DatePicker
      onlyYearPicker
      calendar={persian}
      value={dateParamValue}
      onChange={handleChange}
      locale={persian_fa}
      placeholder="براساس سال تاریخ"
      inputClass="h-10 rounded-md border w-full border-input bg-background px-4 py-3 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
      calendarPosition="bottom-right"
    />
  );
}
