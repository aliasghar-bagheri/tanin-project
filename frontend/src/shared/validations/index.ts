import { z } from "zod";
import { MAX_AVATAR_FILE_SIZE } from "../constants";

const AvatarSchema = z
  .instanceof(File, { message: "آواتار کاربر ضروری است" })
  .refine(file => file.size <= MAX_AVATAR_FILE_SIZE, {
    message: "حجم فایل باید کمتر از 5 مگابایت باشد",
  })
  .refine(file => ["image/png", "image/jpg", "image/jpeg", "image/svg"].includes(file.type), {
    message: "فرمت فایل معتبر نیست",
  });

export { AvatarSchema };
