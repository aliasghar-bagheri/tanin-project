'use client';

import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import { Form } from '@/shared/components/ui/form';

import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderIcon, XIcon } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { companySocialsSchema, T_CompanySocialsFormData } from '../types';
import TextField from '@/shared/components/ui/text-field';
import { ISocialMedia } from '@/shared/types';

interface I_CompanySocialsLinkFormProps {
  companyId: string | number;
  data: ISocialMedia[];
  isFetching?: boolean;
  create: {
    createSocialFn: (values: T_CompanySocialsFormData) => void;
    isSubmitting?: boolean;
  };
  delete: {
    deleteSocialFn: (socialId: string | number) => void;
    isDeleting: boolean;
  };
}

export default function CompanySocialsLinkForm({
  data,
  isFetching,
  create: { createSocialFn, isSubmitting },
  delete: { deleteSocialFn, isDeleting },
}: I_CompanySocialsLinkFormProps) {
  const form = useForm<T_CompanySocialsFormData>({
    resolver: zodResolver(companySocialsSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      address: '',
    },
  });

  const onSubmit = async (values: T_CompanySocialsFormData) => {
    createSocialFn(values);
  };

  const handleDeleteLink = async (socialId: string | number) => {
    deleteSocialFn(socialId);
  };

  return (
    <div className="grid grid-cols-1 items-start gap-5 w-full">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-5 max-w-sm">
            <TextField form={form} name="name" placeholder="اینستاگرام, واتس آپ, وب سایت و..." />
            <TextField form={form} name="address" placeholder="https://example.com" />

            <Button disabled={!form.formState.isValid || isSubmitting} type="submit">
              {isSubmitting && <LoaderIcon className="animate-spin" />}
              اضافه
            </Button>
          </div>
        </form>
      </Form>

      <div className="flex gap-5 flex-wrap">
        {!isFetching &&
          data &&
          data.map((link) => (
            <Badge key={link.id} variant="secondary">
              <a href={link.address} target="_blank">
                {link.name}
              </a>
              <Button
                disabled={isDeleting}
                onClick={() => handleDeleteLink(link.id)}
                size="icon"
                className="p-1 rounded-full"
                variant="ghost">
                <XIcon />
              </Button>
            </Badge>
          ))}
      </div>
    </div>
  );
}
