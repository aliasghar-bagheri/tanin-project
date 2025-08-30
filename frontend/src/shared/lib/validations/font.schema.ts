import { z } from 'zod';

const FontSchema = z.object({
  font: z.enum(['وزیر متن', 'ایران سنج', 'یکان باخ']),
});

type FontSchemaType = z.infer<typeof FontSchema>;

export { type FontSchemaType, FontSchema };
