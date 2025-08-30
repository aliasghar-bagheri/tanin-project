'use client';

import { toast } from 'sonner';
import { useEditUserProfile } from '../hooks/useAuth';
import { UserProfileFormData } from '../types/user.schema';
import { useAuth } from '../context/auth-context';
import { handleError } from '@/shared/lib/utils';
import UserProfileForm from '../form/profile-form';

export default function ProfileFormWrapper() {
  const { user, isPending, setUser } = useAuth();

  const { mutateAsync: editUserProfile, isPending: isEditing } = useEditUserProfile();

  const onSubmit = async (values: UserProfileFormData) => {
    console.log(values);
    if (!user) return;

    try {
      const { data, message } = await editUserProfile({ profileData: values });

      toast.success(message);

      setUser({
        ...user,
        name: data.name,
        email: data.email,
        phone: data.phone,
        birthday: data.birthday,
        gender: data.gender,
        password: '',
        profile: data.profile,
      });
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };

  if (!user) return null;

  return (
    <UserProfileForm
      initialData={user as UserProfileFormData}
      isEditing={isEditing}
      isFetching={isPending}
      onSubmit={onSubmit}
    />
  );
}
