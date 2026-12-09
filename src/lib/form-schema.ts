import { z } from 'zod';

/**
 * Error messages are dictionary keys (see `contact.errors`), so the client can
 * show them in the active language.
 */
export const formSchema = z.object({
  email: z
    .string()
    .min(1, { message: 'emailRequired' })
    .email({ message: 'emailInvalid' }),
  message: z.string().min(1, { message: 'messageRequired' }),
});

export type TFormSchema = z.infer<typeof formSchema>;

export type TFormErrorKey =
  | 'emailRequired'
  | 'emailInvalid'
  | 'messageRequired';
