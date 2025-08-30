'use client';

import { useCallback } from 'react';
import type { Path, UseFormReturn } from 'react-hook-form';
import DatePicker, { DateObject } from 'react-multi-date-picker';
import TimePicker from 'react-multi-date-picker/plugins/time_picker';
import type { Value } from 'react-multi-date-picker';
import Persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form';
import type { Calendar, Locale } from 'react-date-object';

interface IDatePickerFieldProps<T extends object> {
  form: UseFormReturn<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  isRequired?: boolean;
  disabled?: boolean;
  includeTime?: boolean;
  calendar?: Calendar;
  locale?: Locale;
  format?: string;
  dir?: 'rtl' | 'ltr';
}

const DatePickerFieldMulti = <T extends object>({
  form,
  name,
  label,
  placeholder = 'تاریخ را انتخاب کنید',
  isRequired = false,
  disabled = false,
  includeTime = false,
  calendar = Persian,
  locale = persian_fa,
  format = includeTime ? 'YYYY/MM/DD HH:mm' : 'YYYY/MM/DD',
  dir = 'rtl',
}: IDatePickerFieldProps<T>) => {
  const plugins = includeTime ? [<TimePicker key={0} position="right" />] : [];

  const handleDateChange = useCallback((date: Value, onChange: <T>(value: T) => void) => {
    if (date && date instanceof DateObject) {
      onChange(date.toDate());
    } else if (date === null || date === undefined) {
      onChange(undefined);
    }
  }, []);

  // const [dateValue, setDateValue] = useState<DateObject | null>(null);

  // Initialize dateValue from form value if it exists
  // useEffect(() => {
  //   const formValue = form.getValues(name) as Date | undefined;
  //   if (formValue) {
  //     setDateValue(new DateObject({ date: formValue, calendar, locale }));
  //   }
  // }, [form, name, calendar, locale]);

  // Plugins array with optional TimePicker

  return (
    <FormField
      name={name}
      control={form.control}
      render={({ field }) => (
        <FormItem className="flex flex-col justify-start">
          {label && (
            <FormLabel>
              <div className="flex items-center gap-x-1">
                {label}
                {isRequired && <span className="text-destructive">*</span>}
              </div>
            </FormLabel>
          )}
          <FormControl>
            <DatePicker
              value={field.value ? new DateObject({ date: field.value, calendar, locale }) : null}
              onChange={(date: Value) => handleDateChange(date, field.onChange)}
              plugins={plugins}
              calendar={calendar}
              locale={locale}
              format={format}
              disabled={disabled}
              placeholder={placeholder}
              inputClass="h-10 rounded-md border w-full border-input bg-background px-4 py-3 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
              calendarPosition={dir === 'rtl' ? 'bottom-right' : 'bottom-left'}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default DatePickerFieldMulti;
