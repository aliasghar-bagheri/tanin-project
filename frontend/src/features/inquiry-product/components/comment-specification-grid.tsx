import { Building2, CircleCheck, Clock, Globe, Hash, MapPin, Package, Scale } from 'lucide-react';
import { memo } from 'react';

interface ICommentSpecificationGridProps {
  specifications: {
    offer_name_persian: string;
    offer_name_english: string;
    offer_brand: string;
    builder_contry: string;
    count: number;
    commodity_code: string;
    match: string;
    purchase_country: string;
    duration_receipt: string;
  };
  className?: string;
}

const CommentSpecificationGrid = ({
  specifications,
  className = '',
}: ICommentSpecificationGridProps) => {
  const {
    offer_name_persian,
    offer_name_english,
    offer_brand,
    builder_contry,
    count,
    commodity_code,
    match,
    purchase_country,
    duration_receipt,
  } = specifications;

  const specs = [
    { icon: <Package size={12} />, label: 'نام', value: offer_name_persian },
    { icon: <Globe size={12} />, label: 'نام لاتین', value: offer_name_english },
    { icon: <Package size={12} />, label: 'برند', value: offer_brand },
    { icon: <MapPin size={12} />, label: 'کشور', value: builder_contry },
    { icon: <Scale size={12} />, label: 'تعداد', value: count.toString() },
    { icon: <Hash size={12} />, label: 'کد فنی', value: commodity_code },
    { icon: <CircleCheck size={12} />, label: 'مطابقت', value: match },
    { icon: <Building2 size={12} />, label: 'تامین کننده', value: purchase_country },
    { icon: <Clock size={12} />, label: 'زمان تحویل', value: duration_receipt },
  ];

  return (
    <div className={`grid grid-cols-2 md:grid-cols-3 gap-2 text-xs ${className}`}>
      {specs.map((spec, index) => (
        <div key={index} className="flex items-center gap-1 p-2 bg-muted/10 rounded">
          <span className="text-muted-foreground">{spec.icon}</span>
          <span className="text-muted-foreground">{spec.label}:</span>
          <span className="font-medium truncate">{spec.value}</span>
        </div>
      ))}
    </div>
  );
};

export default memo(CommentSpecificationGrid);
