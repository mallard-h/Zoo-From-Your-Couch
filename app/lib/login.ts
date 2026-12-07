/*
 * Author: Noah Stelmack
 * Date: December 6, 2026
 * Description: Zod schema for the login form.
 */


import { z } from "zod";
 
export const loginSchema = z.object({
  email: z.email({ error: "That does not look like an email address." }),
  password: z.string().min(6, { error: "At least 6 characters." }),
});
 
export type LoginInput = z.infer<typeof loginSchema>;
