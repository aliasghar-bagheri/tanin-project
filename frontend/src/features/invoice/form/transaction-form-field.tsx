import { Button } from "@/shared/components/ui/button";
import { UseFormReturn } from "react-hook-form";
import { T_ProformaInvoiceFormData } from "../types/invoice.schema";
import { FormattedNumberInput } from "@/shared/components/ui/formatted-number-input";
import TextField from "@/shared/components/ui/text-field";
import TextareaField from "@/shared/components/ui/textarea-field";
import FileUploaderField from "@/shared/components/ui/file-uploader-field";

interface I_TransactionFormFieldsProps {
  form: UseFormReturn<T_ProformaInvoiceFormData>;
  index: number;
  remove: (index: number) => void;
}

export default function TransactionFormFields({
  form,
  index,
  remove,
}: I_TransactionFormFieldsProps) {
  return (
    <div className="space-y-8">
      <Button
        type="button"
        variant="destructive"
        onClick={() => remove(index)}
        disabled={!index}
        className="mb-8"
      >
        حذف کالا
      </Button>
      <h4 className="text-xl font-medium">مشخصات کالا یا خدمات مورد معامله</h4>
      <FileUploaderField
        form={form}
        name={`transaction.${index}.attached_file`}
        label="افزودن پیوست"
      />

      <div className="grid grid-cols-2 xl:grid-cols-3 gap-6">
        <TextField
          form={form}
          name={`transaction.${index}.commodity_code`}
          label="شناسه کالا/خدمات"
        />

        <FormattedNumberInput form={form} name={`transaction.${index}.count`} label="تعداد" />

        <TextField form={form} name={`transaction.${index}.unit`} label="واحد" />

        <FormattedNumberInput
          form={form}
          name={`transaction.${index}.amount`}
          label="مبلغ واحد (ریال)"
        />
        <FormattedNumberInput
          form={form}
          name={`transaction.${index}.total_amount`}
          label="مبلغ کل (ریال)"
        />
        <FormattedNumberInput
          form={form}
          name={`transaction.${index}.discount_amount`}
          label="مبلغ تخفیف (ریال)"
        />
        <FormattedNumberInput
          form={form}
          name={`transaction.${index}.after_discount_amount`}
          label="مبلغ کل پس از تخفیف (ریال)"
        />
        <FormattedNumberInput
          form={form}
          name={`transaction.${index}.tax`}
          label="جمع مالیات و عوارض (ریال)"
        />
        <FormattedNumberInput
          form={form}
          name={`transaction.${index}.final_amount`}
          label="جمع مبلغ کل (جمع مالیات, عوارض) (ریال)"
        />
        <TextareaField
          form={form}
          name={`transaction.${index}.description`}
          label="توضیحات"
          className="col-span-full"
        />
      </div>
    </div>
  );
}
