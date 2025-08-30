import { z } from 'zod';

const inquiryBrandSchema = z.object({
  name: z.string().min(1, 'نام برند استعلام ضروری است'),
  description: z.string().optional(),
  status: z.enum(['active', 'deactive']),
});

type InquiryBrandFormData = z.infer<typeof inquiryBrandSchema>;

interface IInquiryBrand {
  id: number;
  name: string;
  description?: string;
  status: 'active' | 'deactive';
  created_at: string;
  updated_at: string;
}

export { type InquiryBrandFormData, type IInquiryBrand, inquiryBrandSchema };
