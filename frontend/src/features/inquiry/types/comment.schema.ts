import { z } from "zod";

const CommentSchema = z.object({
  forward_to: z.array(z.union([z.string(), z.number()])).min(1, "انتخاب حداقل یک کاربر ضروری است"),
  description: z.string().optional(),
});

type CommentSchemaType = z.infer<typeof CommentSchema>;

export { type CommentSchemaType, CommentSchema };
