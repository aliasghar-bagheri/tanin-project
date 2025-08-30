import { ReactNode } from 'react';

interface ProductSpecItemProps {
  label: string;
  value: string | ReactNode;
  icon?: ReactNode;
  className?: string;
}

export default function ProductSpecItem({
  label,
  value,
  icon,
  className = '',
}: ProductSpecItemProps) {
  return (
    <div className={`spec-item ${className}`}>
      <div className="flex items-center gap-2 spec-label">
        {icon && <span className="text-muted-foreground">{icon}</span>}
        <span>{label}</span>
      </div>
      <div className="spec-value">{value}</div>
    </div>
  );
}
