import { type ProductBodyDetail } from '../types/inquiry-product.schema';
import { Building2, CheckCircle, Globe, Hash, Package, Scale, Settings } from 'lucide-react';
import { Separator } from '@/shared/components/ui/separator';
import ProductSpecGrid from './product-spec-grid';
import ProductSpectItem from './product-spec-item';
import ProductSpecItem from './product-spec-item';
import ExpandableSection from '@/shared/components/ui/expandable-section';

interface IProductDetails {
  productDetail: ProductBodyDetail;
}

export default async function ProductBodyDetails({ productDetail }: IProductDetails) {
  const {
    company,
    tecnical_code,
    english_name,
    accept_technical,
    brand,
    type,
    description,
    count,
    inquiry_number,
  } = productDetail;

  return (
    <div className="space-y-6">
      <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
        <div className="flex items-center gap-3">
          <Hash size={20} className="text-primary" />

          <div>
            <p className="text-sm text-muted-foreground">شماره استعلام</p>
            <p className="text-lg font-bold text-primary">{inquiry_number}</p>
          </div>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-lg font-semibold text-foreground flex items-center mb-4 gap-2">
          <Settings size={20} />
          مشخصات کالا
        </h3>

        <ProductSpecGrid>
          <ProductSpectItem
            label="نام شرکت"
            value={company.companies_name}
            icon={<Building2 size={16} />}
          />
          <ProductSpecItem label="برند" value={brand} icon={<Package size={16} />} />

          <ProductSpecItem
            label="تعداد کالا درخواستی"
            value={count.toString()}
            icon={<Scale size={16} />}
          />

          <ProductSpecItem label="کد فنی" value={tecnical_code} icon={<Hash size={16} />} />

          <ProductSpecItem
            label="تایید فنی"
            value={accept_technical}
            icon={<CheckCircle size={16} />}
          />

          <ProductSpecItem label="شرح لاتین" value={english_name} icon={<Globe size={16} />} />

          <ProductSpecItem label="واحد کالا" value={type} icon={<Package size={16} />} />
        </ProductSpecGrid>
      </div>

      <Separator />

      <ExpandableSection title="توضیحات" className="mt-6">
        <p className="text-muted-foreground leading-relaxed text-sm">{description}</p>
      </ExpandableSection>
    </div>
  );
}
