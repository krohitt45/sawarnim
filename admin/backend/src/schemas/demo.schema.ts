import { z } from 'zod';

const phoneRegex = /^[+\d][\d\s()-]{7,19}$/;

export const demoRequestSchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, 'Parent name must be at least 2 characters.')
    .max(100, 'Parent name must be under 100 characters.'),
  studentName: z
    .string()
    .trim()
    .min(2, 'Student name must be at least 2 characters.')
    .max(100, 'Student name must be under 100 characters.'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .max(255, 'Email is too long.'),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Please enter a valid phone number (8-20 digits).'),
  studentClass: z
    .string()
    .trim()
    .min(1, 'Please select or enter the student class/grade.'),
  city: z
    .string()
    .trim()
    .max(100, 'City must be under 100 characters.')
    .optional()
    .or(z.literal('')),
  interestedProgram: z
    .string()
    .trim()
    .min(1, 'Please select the program you want to preview in the demo.'),
  preferredMode: z
    .string()
    .trim()
    .optional()
    .or(z.literal('')),
  preferredDay: z
    .string()
    .trim()
    .optional()
    .or(z.literal('')),
  preferredTime: z
    .string()
    .trim()
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .trim()
    .max(2000, 'Message cannot exceed 2000 characters.')
    .optional()
    .or(z.literal('')),
  consent: z
    .boolean()
    .optional()
    .default(true),
});

export type DemoRequestInput = z.infer<typeof demoRequestSchema>;

