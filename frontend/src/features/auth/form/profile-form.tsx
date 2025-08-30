'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import DatePicker, { DateObject } from 'react-multi-date-picker';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/shared/components/ui/form';
import { Button } from '@/shared/components/ui/button';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import { toPersianUserRole } from '@/shared/lib/utils';
import { useEffect } from 'react';
import { Card, CardContent, CardTitle } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import PasswordField from '@/shared/components/ui/password-field';
import SelectField from '@/shared/components/ui/select-field';
import SubmitButton from '@/shared/components/ui/submit-button';
import { UserProfileFormData, userProfileSchema } from '@/features/auth/types/user.schema';
import AvatarUploader from '@/shared/components/ui/avatar-uploader';
import TextField from '@/shared/components/ui/text-field';
import { useMoveBack } from '@/shared/hooks/use-move-back';

interface IUserProfileFormProps {
  initialData: UserProfileFormData;
  isEditing: boolean;
  isFetching: boolean;
  onSubmit: (values: UserProfileFormData) => Promise<void>;
}

export default function UserProfileForm(props: IUserProfileFormProps) {
  const moveBack = useMoveBack();

  const form = useForm<UserProfileFormData>({
    resolver: zodResolver(userProfileSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      birthday: '',
      gender: 'male',
      phone: '',
      profile: '',
      password: '',
    },
  });

  useEffect(() => {
    if (props.initialData) {
      const birthdayValue = new DateObject(props.initialData.birthday || '').toDate();
      form.reset({
        profile: props.initialData.profile,
        name: props.initialData.name,
        gender: props.initialData.gender,
        email: props.initialData.email,
        phone: props.initialData.phone,
        birthday: birthdayValue,
      });
    }
  }, [props.initialData, form]);

  const handleSubmit = async (values: UserProfileFormData) => {
    await props.onSubmit(values);
  };

  return (
    <Card className="p-8 space-y-5 container mx-auto">
      <CardTitle className="flex items-center gap-5">
        اطلاعات کاربر
        {props.initialData && (
          <Badge variant="outline" className="text-sm">
            {toPersianUserRole(props.initialData.roles)}
          </Badge>
        )}
      </CardTitle>
      <CardContent>
        <fieldset className={`transition ${props.isFetching ? 'blur' : ''}`}>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8 grid grid-cols-2 gap-x-5">
              <FormField
                control={form.control}
                name="profile"
                render={({ field }) => (
                  <FormItem className="col-span-full mb-5">
                    <FormControl>
                      <AvatarUploader
                        src={
                          typeof props.initialData.profile === 'string'
                            ? props.initialData.profile
                            : undefined
                        }
                        onBlur={field.onBlur}
                        handleChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <TextField form={form} name="name" label="نام و نام خانوادگی" />
              <TextField form={form} name="email" label="ایمیل" />
              <TextField form={form} name="phone" label="شماره تلفن" />

              <FormField
                control={form.control}
                name="birthday"
                render={({ field }) => (
                  <FormItem className="flex flex-col gap-y-2">
                    <FormLabel>تاریخ تولد</FormLabel>
                    <FormControl>
                      <DatePicker
                        value={field.value}
                        onChange={(date: DateObject) => {
                          if (date && date !== null) {
                            field.onChange(date.toDate());
                          }
                        }}
                        calendar={persian}
                        locale={persian_fa}
                        format="YYYY/MM/DD"
                        inputClass="h-10 rounded-md border w-full border-input bg-background px-4 py-3 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <SelectField
                form={form}
                name="gender"
                label="جنسیت"
                options={[
                  { label: 'مرد', value: 'male' },
                  { label: 'زن', value: 'female' },
                ]}
              />
              <PasswordField form={form} name="password" label="رمز عبور" />

              <div className="col-span-full flex justify-end gap-x-5">
                <Button onClick={moveBack} type="button" variant="ghost">
                  انصراف
                </Button>
                <SubmitButton
                  type="submit"
                  disabled={props.isEditing || props.isFetching}
                  isLoading={props.isEditing}>
                  بروزرسانی
                </SubmitButton>
              </div>
            </form>
          </Form>
        </fieldset>
      </CardContent>
    </Card>
  );
}
