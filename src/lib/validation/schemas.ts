import { z } from "zod";

export const emailSchema = z.string().email("Enter a valid email address.");

export const clientSchema = z.object({
  name: z.string().min(2, "Client name is required."),
  industry: z.string().min(2, "Industry is required."),
  contactName: z.string().min(2, "Contact name is required."),
  billingEmail: emailSchema,
  monthlyRetainer: z.coerce.number().min(0, "Monthly retainer cannot be negative."),
});

export const deliverableSchema = z.object({
  clientId: z.string().min(1, "Choose a client."),
  title: z.string().min(3, "Title is required."),
  description: z.string().min(10, "Describe the promised work."),
  dueDate: z.string().min(1, "Due date is required."),
  valueEstimate: z.coerce.number().min(0),
});

export const approvalResponseSchema = z.object({
  approvalId: z.string().min(1),
  decision: z.enum(["approved", "changes_requested"]),
  comment: z.string().max(1000).optional(),
});

export const checkoutSchema = z.object({
  tier: z.enum(["pro", "agency"]),
  email: emailSchema.optional(),
});

export const reportRequestSchema = z.object({
  clientId: z.string().min(1),
  period: z.string().min(3).default("Current month"),
});
