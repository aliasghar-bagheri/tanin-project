'use client';

import { Button, ButtonProps } from './button';
import { ArrowRightIcon } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { useMoveBack } from '@/shared/hooks/use-move-back';
interface BackButtonProps {
  variant?: ButtonProps['variant'];
  label?: string;
  className?: string;
}

export default function BackButton({
  variant = 'ghost',
  className = '',
  label = 'برگشت',
}: BackButtonProps) {
  const handleMove = useMoveBack();

  return (
    <Button
      onClick={handleMove}
      variant={variant}
      className={cn('text-xl [&_svg]:size-6', className)}>
      <ArrowRightIcon />
      {label}
    </Button>
  );
}
