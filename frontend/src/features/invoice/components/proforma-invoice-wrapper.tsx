'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { ICompany } from '@/features/company/types';
import DownloadProformaInvoiceBtn from './download-proforma-invoice-btn';
import { useState } from 'react';
import ProformaInfoDisplay from './proforma-invoice-display';
import { Button } from '@/shared/components/ui/button';
import { Edit, PrinterIcon } from 'lucide-react';
import ProformaInvoiceForm from '../form/proforma-invoice-form';
import { IProformaInvoice } from '../types/invoice.schema';

interface IProformaInvoiceWrapperProps {
  proformaInvoice: IProformaInvoice[];
  companyInfo: ICompany;
  inquiryNumber: number;
}

export default function ProformaInvoiceWrapper({ proformaInvoice }: IProformaInvoiceWrapperProps) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>مشخصات پیش فاکتور</CardTitle>

          <div className="flex items-center gap-x-2">
            <DownloadProformaInvoiceBtn />
            {/* <PrintProformaInvoice
              proformaInvoice={proformaInvoice}
              companyInfo={companyInfo}
              inquiryNumber={inquiryNumber}
            /> */}
            <Button variant="outline" size="sm">
              <PrinterIcon />
              چاپ پیش فاکتور
            </Button>
            {!isEditing && (
              <Button size="sm" onClick={() => setIsEditing(true)}>
                <Edit />
                ویرایش پیش فاکتور
              </Button>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isEditing ? (
          <ProformaInvoiceForm
            initialData={proformaInvoice}
            onCloseEditMode={() => setIsEditing(false)}
          />
        ) : (
          <ProformaInfoDisplay proformaInvoice={proformaInvoice} />
        )}
      </CardContent>
    </Card>
  );
}
