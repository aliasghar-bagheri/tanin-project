import { AvatarSchema } from "@/shared/validations";
import { z } from "zod";

const GroupSchema = z.object({
  image: z.string().or(AvatarSchema).optional(),
  name: z
    .string()
    .min(3, "نام گروه باید حداقل 3 کاراکتر باشد")
    .max(50, "نام گروه نمی تواند بیش از 50 کاراکتر باشد"),
  description: z.string(),
});

type GroupSchemaType = z.infer<typeof GroupSchema>;

export { type GroupSchemaType, GroupSchema };
