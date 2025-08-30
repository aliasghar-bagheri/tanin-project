import { AvatarSchema } from '@/shared/validations';
import { z } from 'zod';

const emailSchema = z
  .string()
  .min(1, { message: 'ایمیل ضروری است' })
  .email({ message: 'لطفا یک ایمیل معتبر را وارد کنید' })
  .transform((email) => email.toLowerCase());

const passwordSchema = z.string().min(8, { message: 'رمز عبور باید بیشتر از 8 کارکتر باشد' });

const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

const userSchema = z.object({
  profile: z.union([z.string().nullable(), AvatarSchema.optional()]),
  name: z.string().min(1, 'نام و نام خانوادگی ضروری است'),
  phone: z.union([
    z
      .string()
      .regex(/^\d+$/, { message: 'شماره تماس باید عددی باشد' })
      .length(11, 'شماره تماس باید 11 رقم باشد'),
    z.string().length(0),
  ]),
  roles: z.enum(
    [
      'general_manager',
      'business_manager',
      'accounting_manager',
      'inquiry_expert',
      'accounting_expert',
      'business_expert',
    ],
    {
      message: 'سطح دسترسی ضروری است',
    }
  ),
  job: z.string().optional(),
  gender: z.enum(['male', 'female'], { message: 'جنسیت الزامی است' }),
  password: z.string().optional(),
  birthday: z.union([z.string().or(z.date()).optional(), z.null()]),
  email: emailSchema,
  working_hour: z.enum(['پاره وقت', 'تمام وقت'], { message: 'نوع همکاری الزامی است' }),
});

const userProfileSchema = userSchema
  .omit({
    job: true,
    working_hour: true,
  })
  .extend({
    password: z.optional(z.string()).or(z.string().length(8)),
  });

type LoginFormData = z.infer<typeof loginSchema>;
type UserFormData = z.infer<typeof userSchema>;
type UserProfileFormData = z.infer<typeof userProfileSchema>;

export {
  type LoginFormData,
  type UserFormData,
  type UserProfileFormData,
  loginSchema,
  userSchema,
  userProfileSchema,
};
