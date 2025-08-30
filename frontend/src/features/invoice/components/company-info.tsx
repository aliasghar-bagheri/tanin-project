import { ICompany } from '@/features/company/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { memo } from 'react';

interface ICompanyInfoProps {
  company: ICompany;
}

const CompanyInfo = ({ company }: ICompanyInfoProps) => {
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle>اطلاعات شرکت</CardTitle>
      </CardHeader>
      <CardContent className="flex items-center flex-wrap gap-6">
        <p>نام: {company.name}</p>
        <p>کد ثبت: {company.register_code}</p>
        <p>کد اقتصادی: {company.economic_code}</p>
        <p>کد ملی: {company.national_code}</p>
        <p>کد پستی: {company.postal_code}</p>
        <p>شماره تماس: {company.phone}</p>
        <p>استان: {company.state}</p>
        <p>شهر: {company.city}</p>
        <p>نوع مشتری: {company.type}</p>
        <p>آدرس: {company.address}</p>
      </CardContent>
    </Card>
  );
};

export default memo(CompanyInfo);
