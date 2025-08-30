'use client';

import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { UserFormData, userSchema } from '../types/user.schema';
import { Form, FormControl, FormMessage } from '@/shared/components/ui/form';
import { FormItem } from '@/shared/components/ui/form';
import { Button } from '@/shared/components/ui/button';
import { FormField } from '@/shared/components/ui/form';
import TextField from '@/shared/components/ui/text-field';
import { ACCESS_LEVEL_OPTIONS, GENDER_OPTIONS, WORKING_HOUR_OPTIONS } from '@/shared/constants';
import DatePickerFieldMulti from '@/shared/components/ui/date-picker-field-multi';
import PasswordField from '@/shared/components/ui/password-field';
import SelectField from '@/shared/components/ui/select-field';
import AvatarUploader from '@/shared/components/ui/avatar-uploader';
import SubmitButton from '@/shared/components/ui/submit-button';
import { useForm } from 'react-hook-form';
import ContainerSection from '@/shared/components/ui/container-section';

type T_UserFormProps =
  | {
      mode: 'CREATE';
      isSubmitting?: boolean;
      onSubmit: (values: UserFormData) => Promise<void>;
    }
  | {
      mode: 'UPDATE';
      initialData: UserFormData;
      isSubmitting?: boolean;
      onSubmit: (values: UserFormData) => Promise<void>;
    };

export default function UserForm(props: T_UserFormProps) {
  const initialDataUserForm =
    props.mode === 'UPDATE'
      ? { ...props.initialData, password: '' }
      : {
          phone: '',
          name: '',
          email: '',
          password: '',
          job: '',
        };

  const form = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    mode: 'onChange',
    defaultValues: initialDataUserForm,
  });

  async function handleSubmit(values: UserFormData) {
    await props.onSubmit(values);
  }

  return (
    <div className="space-y-5">
      <Link href="/users">
        <Button variant="ghost" className="text-xl [&_svg]:size-5 font-medium">
          <ArrowRightIcon />
          {props.mode === 'CREATE' ? 'ایجاد نقش' : `ویرایش نقش ${props.initialData.name}`}
        </Button>
      </Link>
      <ContainerSection className="py-7 px-14 bg-white rounded-lg">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-5">
            <div className="grid lg:grid-cols-3  gap-6 items-start">
              <FormField
                control={form.control}
                name="profile"
                render={({ field }) => (
                  <FormItem className="col-span-full mb-5">
                    <FormControl>
                      <AvatarUploader
                        src={
                          props.mode === 'UPDATE'
                            ? typeof props.initialData.profile === 'string'
                              ? props.initialData.profile
                              : undefined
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
              <TextField form={form} name="phone" label="شماره تماس" />

              <SelectField
                form={form}
                name="roles"
                label="سطح دسترسی"
                options={ACCESS_LEVEL_OPTIONS}
              />
              <DatePickerFieldMulti
                form={form}
                name="birthday"
                label="تاریخ تولد"
                placeholder="تاریخ تولد را انتخاب کنید"
              />
              <TextField form={form} type="email" name="email" label="ایمیل" />
              <SelectField
                form={form}
                name="working_hour"
                label="نوع همکاری"
                options={WORKING_HOUR_OPTIONS}
              />

              <TextField form={form} name="job" label="شغل" />

              <SelectField form={form} name="gender" label="جنسیت" options={GENDER_OPTIONS} />

              <PasswordField form={form} name="password" label="رمز عبور" />
            </div>
            <div className="flex justify-end">
              <SubmitButton
                disabled={props.isSubmitting}
                isLoading={props.isSubmitting}
                type="submit">
                {props.mode === 'UPDATE' ? 'بروزرسانی' : 'ثبت'} نقش
              </SubmitButton>
            </div>
          </form>
        </Form>
      </ContainerSection>
    </div>
  );
}
