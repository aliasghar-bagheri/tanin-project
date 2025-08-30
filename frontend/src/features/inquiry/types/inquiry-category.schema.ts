import { z } from 'zod';

const inquiryCategorySchema = z.object({
  name: z.string().min(1, 'نام دسته بندی استعلام ضروری است'),
  description: z.string().optional(),
  status: z.enum(['active', 'deactive']),
});

type InquiryCategoryFormData = z.infer<typeof inquiryCategorySchema>;

interface IInquiryCategory {
  id: number;
  name: string;
  description: string;
  status: 'active' | 'deactive';
  created_at: string;
  updated_at: string;
}

export { type InquiryCategoryFormData, type IInquiryCategory, inquiryCategorySchema };
