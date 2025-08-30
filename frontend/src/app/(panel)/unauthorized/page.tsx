import { Button } from '@/shared/components/ui/button';
import ContainerSection from '@/shared/components/ui/container-section';
import { ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export default function UnauthorizedPage() {
  return (
    <ContainerSection className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <ShieldAlert className="h-16 w-16 text-destructive mb-4" />
      <h1 className="text-2xl font-bold mb-2">دسترسی رد شد</h1>
      <p className="text-muted-foreground mb-6 max-w-md">
        با عرض پوزش, شما دسترسی به این صفحه را ندارید. نقش فعلی شما مجوز های لازم را ندارد
      </p>
      <Button asChild>
        <Link href="/">برگشت به داشبورد</Link>
      </Button>
    </ContainerSection>
  );
}
