import { cookies } from 'next/headers';
import { setCookieOnReq } from '@/shared/lib/utils';
import { notFound } from 'next/navigation';
import { getInquiryDetailsByIdApi } from '@/features/inquiry/services/inquiry.service';
import InquiryDetails from '@/features/inquiry/components/inquiry-details';
import InquiryProductList from '@/features/inquiry/components/inquiry-product-list';
import { PurchaseProcess } from '@/features/inquiry/components/purchase-process/purchase-process';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/ui/tabs';
import InquiryAccess from '@/features/inquiry/components/inquiry-access';
import BackButton from '@/shared/components/ui/back-button';

export default async function InquiryDetailsPage(props: {
  params: Promise<{ inquiryId: string }>;
}) {
  const params = await props.params;
  const inquiryId = params.inquiryId;

  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const inquiryDetailsData = await getInquiryDetailsByIdApi(inquiryId, options);

  if (!inquiryDetailsData) notFound();

  const { users_inquiry, inquiry } = inquiryDetailsData;

  return (
    <div className="space-y-5 container mx-auto">
      <BackButton />
      <div className="grid grid-cols-2 gap-2">
        <div>
          <InquiryDetails inquiry={inquiry} />
          <InquiryAccess usersInquiry={users_inquiry} inquiryId={inquiryId} />
        </div>
        <div>
          <Tabs defaultValue="inquiry-products">
            <TabsList>
              <TabsTrigger value="inquiry-products">کالاهای استعلام</TabsTrigger>
              <TabsTrigger value="inquiry-process-buys">فرایند خرید استعلام</TabsTrigger>
            </TabsList>
            <TabsContent value="inquiry-products">
              <InquiryProductList inquiryProductList={inquiry.commodity} inquiryId={inquiryId} />
            </TabsContent>
            <TabsContent value="inquiry-process-buys">
              <PurchaseProcess inquiryId={inquiryId} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
