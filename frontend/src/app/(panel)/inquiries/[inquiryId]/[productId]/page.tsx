import { setCookieOnReq } from '@/shared/lib/utils';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { getCommodityDetailsApi } from '@/features/inquiry/services/inquiry.service';
import ProductCommentsList from '@/features/inquiry-product/components/product-comments-list';
import ContainerSection from '@/shared/components/ui/container-section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/components/ui/tabs';
import AccountingCommentList from '@/features/accounting/components/accounting-comment-list';
import BackButton from '@/shared/components/ui/back-button';
import ProductDetails from '@/features/inquiry-product/components/product-details';

export default async function ProductDetailPage(props: {
  params: Promise<{ productId: string; inquiryId: string }>;
}) {
  const params = await props.params;
  const { productId } = params || {};

  const cookie = await cookies();
  const options = setCookieOnReq(cookie);

  const productDetails = await getCommodityDetailsApi(productId, options);

  if (!productDetails) notFound();

  return (
    <ContainerSection className="space-y-5 h-[70vh]">
      <BackButton />
      <div className="grid grid-cols-2 gap-2">
        <ProductDetails productDetails={productDetails} />
        <Tabs defaultValue="comments">
          <TabsList className="w-[360px] flex justify-end ml-auto">
            <TabsTrigger value="comments" className="flex-1">
              کالاهای ثبت شده واحد بازرگانی
            </TabsTrigger>
            <TabsTrigger value="accounting" className="flex-1">
              بخش حسابداری
            </TabsTrigger>
          </TabsList>
          <TabsContent value="comments">
            <ProductCommentsList
              commodityAnswers={productDetails.commodity_answers}
              inquiryId={productDetails.inquiry_id}
              productId={productDetails.id}
            />
          </TabsContent>
          <TabsContent value="accounting">
            <AccountingCommentList
              accounting={productDetails.accounting}
              inquiryId={productDetails.inquiry_id}
              productId={productDetails.id}
            />
          </TabsContent>
        </Tabs>
      </div>
    </ContainerSection>
  );
}
