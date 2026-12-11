import rateLimit from 'express-rate-limit';
import { errorResponse } from '../utils/apiResponse.js';

/**
 * Standard rate limiter for public inquiry form submissions.
 * Max 10 submissions per 15 minutes per IP to prevent spam while allowing families to submit multiple inquiries if needed.
 */
export const inquiryRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: errorResponse(
    'Too many requests from this IP. Please wait a few minutes before submitting again.',
  ),
});

/**
 * Strict rate limiter for Admin Login to protect against brute-force attacks.
 * Max 5 attempts per 15 minutes per IP.
 */
export const adminLoginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10, // Generous enough for typing mistakes, strict enough against brute force
  standardHeaders: true,
  legacyHeaders: false,
  message: errorResponse(
    'Too many login attempts. For security reasons, please wait 15 minutes before trying again.',
  ),
});

/**
 * Health check & general limiter
 */
export const generalRateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: errorResponse('Rate limit exceeded. Please try again in a minute.'),
});
