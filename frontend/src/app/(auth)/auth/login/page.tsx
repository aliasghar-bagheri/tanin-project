import LoginFormWrapper from '@/features/auth/components/login-form-wrapper';
import Logo from '@/shared/components/logo';
import { Card, CardContent, CardHeader } from '@/shared/components/ui/card';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ورود به حساب کاربری',
};

export default function LoginPage() {
  return (
    <Card className="max-w-[400px] w-full mx-auto rounded-3xl">
      <CardHeader>
        <Logo width={100} height={74} className="mx-auto" />
      </CardHeader>
      <CardContent>
        <LoginFormWrapper />
      </CardContent>
    </Card>
  );
}
