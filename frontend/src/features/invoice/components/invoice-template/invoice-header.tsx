import { toLocalDateString } from "@/shared/lib/utils";

interface InvoiceHeaderProps {
  expireDate: string;
}

export function InvoiceHeader({ expireDate }: InvoiceHeaderProps) {
  return (
    <div className="header">
      <div className="title">صورتحساب فروش کالا و خدمات</div>
      <div className="date">تاریخ: {toLocalDateString(expireDate)}</div>
    </div>
  );
}
