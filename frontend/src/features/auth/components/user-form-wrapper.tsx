'use client';

import { toast } from 'sonner';
import UserForm from '../form/user-form';
import { UserFormData } from '../types/user.schema';
import { handleError } from '@/shared/lib/utils';
import { useRouter } from 'next/navigation';
import { useEditUser } from '../hooks/useAuth';
import { useCreateNewUser } from '../hooks/useAuth';

type T_UserFormWrapperProps =
  | { mode: 'CREATE' }
  | { mode: 'UPDATE'; initialData: UserFormData; userId: string };

export default function UserFormWrapper(props: T_UserFormWrapperProps) {
  const router = useRouter();

  const { mutateAsync: createNewUser, isPending: isCreateNewUserPending } = useCreateNewUser();
  const { mutateAsync: editUser, isPending: isEditUserPending } = useEditUser();

  const onSubmit = async (values: UserFormData) => {
    try {
      const { message } =
        props.mode === 'UPDATE'
          ? await editUser({ userData: values, userId: props.userId })
          : await createNewUser(values);
      toast.success(message);
      router.push('/users');
    } catch (error: unknown) {
      console.log(error);
      const errorMsg = handleError(error);
      toast.error(errorMsg);
    }
  };

  if (props.mode === 'CREATE') {
    return <UserForm mode="CREATE" onSubmit={onSubmit} isSubmitting={isCreateNewUserPending} />;
  }

  return (
    <UserForm
      mode={props.mode}
      initialData={props.initialData}
      onSubmit={onSubmit}
      isSubmitting={isEditUserPending}
    />
  );
}
