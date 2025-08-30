import { toPersianNumber } from '@/shared/lib/utils';

interface CompanyInfoProps {
  title: string;
  company: {
    name?: string;
    economic_code?: string;
    national_code?: string;
    register_code?: string;
    state?: string;
    city?: string;
    postal_code?: string;
    phone?: string;
    address?: string;
  };
}

export function CompanyInfo({ title, company }: CompanyInfoProps) {
  return (
    <>
      <div className="section-title">{title}</div>
      <div className="info-grid grid-background" style={{ padding: '3px' }}>
        <div className="info-item" style={{ gridColumn: '1 / 3', marginBottom: '1px' }}>
          <div className="label">نام شخص حقیقی / حقوقی:</div>
          <div className="value">{company.name || ''}</div>
        </div>
        <div className="info-item" style={{ gridColumn: '3 / 5', marginBottom: '1px' }}>
          <div className="label">کد اقتصادی:</div>
          <div className="value">
            {company.economic_code ? toPersianNumber(company.economic_code) : ''}
          </div>
        </div>
        <div className="info-item" style={{ gridColumn: '1 / 3', marginBottom: '1px' }}>
          <div className="label">شناسه ملی:</div>
          <div className="value">
            {company.national_code ? toPersianNumber(company.national_code) : ''}
          </div>
        </div>
        <div className="info-item" style={{ gridColumn: '3 / 5', marginBottom: '1px' }}>
          <div className="label">شماره ثبت:</div>
          <div className="value">
            {company.register_code ? toPersianNumber(company.register_code) : ''}
          </div>
        </div>
        <div className="info-item" style={{ gridColumn: '1 / 2', marginBottom: '1px' }}>
          <div className="label">استان:</div>
          <div className="value">{company.state || ''}</div>
        </div>
        <div className="info-item" style={{ gridColumn: '2 / 3', marginBottom: '1px' }}>
          <div className="label">شهرستان:</div>
          <div className="value">{company.city || ''}</div>
        </div>
        <div className="info-item" style={{ gridColumn: '3 / 5', marginBottom: '1px' }}>
          <div className="label">کد پستی:</div>
          <div className="value">
            {company.postal_code ? toPersianNumber(company.postal_code) : ''}
          </div>
        </div>
        <div className="info-item" style={{ gridColumn: '1 / 3', marginBottom: '1px' }}>
          <div className="label">تلفن / فکس:</div>
          <div className="value">{company.phone ? toPersianNumber(company.phone) : ''}</div>
        </div>
        <div className="info-item" style={{ gridColumn: '3 / 5', marginBottom: '1px' }}>
          <div className="label">آدرس:</div>
          <div className="value">{company.address || ''}</div>
        </div>
      </div>
    </>
  );
}
