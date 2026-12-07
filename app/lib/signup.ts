

import { z } from "zod";

export const signUpSchema = z
  .object({
    email: z.email({ error: "That does not look like an email address." }),
    password: z.string().min(6, { error: "At least 6 characters." }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type SignUpInput = z.infer<typeof signUpSchema>;
