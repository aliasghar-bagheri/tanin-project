import { ReactNode } from 'react';

interface IProductSpecGridProps {
  children: ReactNode;
  className?: string;
}

export default function ProductSpecGrid({ children, className = '' }: IProductSpecGridProps) {
  return <div className={`product-spec-grid ${className}`}>{children}</div>;
}
