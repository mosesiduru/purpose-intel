import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  name: z.string().trim().min(2, "Enter your name.").max(80).optional().or(z.literal("")),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.string().email("Enter a valid email address."),
  reason: z.string().trim().min(2, "Choose a reason."),
  message: z.string().trim().min(20, "Write at least 20 characters."),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
