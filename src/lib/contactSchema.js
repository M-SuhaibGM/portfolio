import { z } from "zod";

// Shared by the form (instant feedback) and the API route (the check that actually counts).
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email.").max(200, "Email is too long."),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(5000, "Message is too long."),
});

// Zod issues -> { field: first message }. Works for both the form and the route's 400 body.
export function fieldErrors(error) {
  const out = {};
  for (const issue of error.issues) out[issue.path[0]] ??= issue.message;
  return out;
}
