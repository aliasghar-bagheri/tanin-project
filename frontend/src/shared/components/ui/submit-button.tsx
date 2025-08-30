import { Loader2 } from 'lucide-react';
import { Button, ButtonProps } from './button';
interface SubmitButtonProps extends ButtonProps {
  children: React.ReactNode;
  isLoading?: boolean;
}

export default function SubmitButton({ children, isLoading, ...props }: SubmitButtonProps) {
  return (
    <Button {...props} disabled={props.disabled || isLoading}>
      {isLoading && <Loader2 className="animate-spin" />}
      {children}
    </Button>
  );
}
