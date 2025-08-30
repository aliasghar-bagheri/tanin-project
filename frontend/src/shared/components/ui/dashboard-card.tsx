import { CheckIcon, FileIcon, FilePenLineIcon, ShoppingCartIcon, XIcon } from 'lucide-react';
import { Card } from './card';
import { cn } from '@/shared/lib/utils';
import Link from 'next/link';

interface I_DashboardCardProps {
  title: string;
  type: 'total' | 'completed' | 'rejected' | 'draft' | 'purchased';
  value: number;
  className?: string;
  href?: string;
}

export default function DashboardCard({
  title,
  type,
  value,
  className,
  href,
}: I_DashboardCardProps) {
  const getTypeColor = (type: I_DashboardCardProps['type']) => {
    switch (type) {
      case 'total':
        return 'bg-blue-500';
      case 'completed':
        return 'bg-green-500';
      case 'rejected':
        return 'bg-red-500';
      case 'draft':
        return 'bg-yellow-500';
      case 'purchased':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getIcon = (type: I_DashboardCardProps['type']) => {
    switch (type) {
      case 'total':
        return <FileIcon />;
      case 'completed':
        return <CheckIcon />;
      case 'rejected':
        return <XIcon />;
      case 'draft':
        return <FilePenLineIcon />;
      case 'purchased':
        return <ShoppingCartIcon />;
      default:
        return <FileIcon />;
    }
  };

  return (
    <Link href={href || ''}>
      <Card className={cn('p-4', className)}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
          </div>
          <div
            className={cn(
              'h-12 w-12 rounded-full flex items-center justify-center',
              getTypeColor(type)
            )}>
            {getIcon(type)}
          </div>
        </div>
      </Card>
    </Link>
  );
}
