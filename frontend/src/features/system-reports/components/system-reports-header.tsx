import CompanySelector from "./company-selector";
import DatePickerSelector from "./date-picker-selector";
import InquiryCategorySelector from "./inquiry-category-selector";
import InquirySelector from "./inquiry-selector";
import ProductTechnicalCodeSelector from "./product-technical-code-selector";
import UserSelector from "./users-selector";

export default function SystemReportsHeader() {
  return (
    <div className="grid grid-cols-3 xl:grid-cols-6 gap-3">
      <InquirySelector />
      <DatePickerSelector />
      <UserSelector />
      <CompanySelector />
      <ProductTechnicalCodeSelector />
      <InquiryCategorySelector />
    </div>
  );
}
