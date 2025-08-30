'use client';

import { useAuth } from '@/features/auth/context/auth-context';
import { handleError } from '@/shared/lib/utils';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { LoginFormData } from '../types/user.schema';
import LoginForm from '../form/login-form';
import { useSignIn } from '../hooks/useAuth';

export default function LoginFormWrapper() {
  const { setUser } = useAuth();
  const { mutateAsync: signIn, isPending } = useSignIn();
  const router = useRouter();

  const onSubmit = async (values: LoginFormData) => {
    try {
      const { message, user } = await signIn(values);
      toast.success(message);
      setUser(user);
      router.push('/');
    } catch (error) {
      const message = handleError(error);
      toast.error(message);
    }
  };

  return <LoginForm onSubmit={onSubmit} isSubmitting={isPending} />;
}
