import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(4, "Subject must be at least 4 characters.")
    .max(160, "Subject must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(15, "Message must be at least 15 characters.")
    .max(4000, "Message must be 4000 characters or fewer."),
  botcheck: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
