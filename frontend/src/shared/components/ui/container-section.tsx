import { ReactNode } from 'react';

interface I_ContainerSection {
  children?: ReactNode;
  className?: string;
}

export default function ContainerSection({ children, className = '' }: I_ContainerSection) {
  return <section className={`container mx-auto ${className}`}>{children}</section>;
}
