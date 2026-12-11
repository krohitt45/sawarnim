import { z } from 'zod';

const phoneRegex = /^[+\d][\d\s()-]{7,19}$/;

export const schoolInquirySchema = z.object({
  contactPerson: z
    .string()
    .trim()
    .min(2, 'Contact person name must be at least 2 characters.')
    .max(100, 'Name must be under 100 characters.'),
  schoolName: z
    .string()
    .trim()
    .min(2, 'School name must be at least 2 characters.')
    .max(150, 'School name must be under 150 characters.'),
  designation: z
    .string()
    .trim()
    .max(100, 'Designation must be under 100 characters.')
    .optional()
    .or(z.literal('')),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid official email address.')
    .max(255, 'Email is too long.'),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Please enter a valid contact phone number.'),
  city: z
    .string()
    .trim()
    .max(100, 'City must be under 100 characters.')
    .optional()
    .or(z.literal('')),
  state: z
    .string()
    .trim()
    .max(100, 'State must be under 100 characters.')
    .optional()
    .or(z.literal('')),
  interestedIn: z
    .array(z.string().trim())
    .min(1, 'Please select at least one program or collaboration area of interest.')
    .or(
      z.string().trim().transform((val) => [val]),
    ),
  classes: z
    .string()
    .trim()
    .max(100)
    .optional()
    .or(z.literal('')),
  estimatedStudents: z
    .string()
    .trim()
    .max(100)
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .trim()
    .max(3000, 'Message cannot exceed 3000 characters.')
    .optional()
    .or(z.literal('')),
  consent: z
    .boolean()
    .optional()
    .default(true),
});

export type SchoolInquiryInput = z.infer<typeof schoolInquirySchema>;

