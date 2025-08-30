import { Badge } from '@/shared/components/ui/badge';

interface IInquiryStatusBadgeProps {
  status: string;
  type?: 'warning' | 'success';
}

export default function InquiryStatusBadge({ status, type }: IInquiryStatusBadgeProps) {
  const getVariant = () => {
    switch (type) {
      case 'success':
        return 'success';
      case 'warning':
        return 'warning';
      default:
        return 'secondary';
    }
  };

  return <Badge variant={getVariant()}>{status}</Badge>;
}
