'use client';

import { useAuth } from '@/features/auth/context/auth-context';
import { Button } from '@/shared/components/ui/button';
import { Edit } from 'lucide-react';
import { useState } from 'react';
import UserAccessForm from './user-access-form';

interface IInquiryAccessSettingBtnProps {
  inquiryId: string;
}

export default function InquiryAccessSettingBtn({ inquiryId }: IInquiryAccessSettingBtnProps) {
  const [onAccessLevel, setOnAccessLevel] = useState(false);
  const { user } = useAuth();

  if (!user) return null;

  const isAccess = user?.roles !== 'business_expert';

  return (
    isAccess && (
      <>
        <Button variant="secondary" size="sm" onClick={() => setOnAccessLevel(true)}>
          <Edit />
          ویرایش دسترسی
        </Button>

        <UserAccessForm inquiryId={inquiryId} isOpen={onAccessLevel} setIsOpen={setOnAccessLevel} />
      </>
    )
  );
}
