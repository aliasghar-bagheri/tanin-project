import { formatNumberWithCommas, toPersianNumber } from "@/shared/lib/utils";
import { T_ProformaInvoiceFormData } from "../types/invoice.schema";

interface ProductsTableProps {
  products: T_ProformaInvoiceFormData["transaction"];
}

export function ProductsTable({ products }: ProductsTableProps) {
  const totalAmount = products.reduce((acc, proforma) => Number(proforma.final_amount) + acc, 0);

  return (
    <>
      <div className="section-title">مشخصات کالا یا خدمات</div>
      <table className="products-table">
        <thead>
          <tr>
            <th>ردیف</th>
            <th>کد کالا</th>
            <th>شرح کالا</th>
            <th>تعداد</th>
            <th>واحد</th>
            <th>مبلغ واحد (ریال)</th>
            <th>مبلغ کل (ریال)</th>
            <th>مبلغ تخفیف (ریال)</th>
            <th>مبلغ کل پس از تخفیف (ریال)</th>
            <th>جمع مالیات و عوارض (ریال)</th>
            <th>جمع نهایی</th>
          </tr>
        </thead>
        <tbody>
          {products.map((proforma, index) => (
            <tr key={index}>
              <td>{toPersianNumber(index + 1)}</td>
              <td>{toPersianNumber(proforma.commodity_code)}</td>
              <td>{proforma.description || "-"}</td>
              <td>{toPersianNumber(formatNumberWithCommas(proforma.count))}</td>
              <td>{toPersianNumber(proforma.unit)}</td>
              <td>{toPersianNumber(formatNumberWithCommas(proforma.amount))}</td>
              <td>{toPersianNumber(formatNumberWithCommas(proforma.total_amount))}</td>
              <td>{toPersianNumber(formatNumberWithCommas(proforma.discount_amount))}</td>
              <td>{toPersianNumber(formatNumberWithCommas(proforma.after_discount_amount))}</td>
              <td>{toPersianNumber(formatNumberWithCommas(proforma.tax))}</td>
              <td>{toPersianNumber(formatNumberWithCommas(proforma.final_amount))}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={10} style={{ textAlign: "left" }}>
              جمع کل:
            </td>
            <td>{toPersianNumber(formatNumberWithCommas(totalAmount))}</td>
          </tr>
        </tfoot>
      </table>
    </>
  );
}
