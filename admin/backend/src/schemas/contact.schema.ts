import { z } from 'zod';

const phoneRegex = /^[+\d][\d\s()-]{7,19}$/;

export const contactMessageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(100, 'Name must be under 100 characters.'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .max(255, 'Email is too long.'),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Please enter a valid phone number.')
    .optional()
    .or(z.literal('')),
  subject: z
    .string()
    .trim()
    .max(150, 'Subject must be under 150 characters.')
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters long.')
    .max(3000, 'Message cannot exceed 3000 characters.'),
  consent: z
    .boolean()
    .optional()
    .default(true),
});

export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
