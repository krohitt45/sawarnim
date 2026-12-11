import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

// Parse CORS origins from multiple possible environment variables
const rawCors = process.env.CORS_ORIGINS || process.env.FRONTEND_ORIGIN || process.env.FRONTEND_URL || '';
const parsedCors = rawCors
  ? rawCors.split(',').map((o) => o.trim()).filter(Boolean)
  : [
      'http://localhost:3000',
      'http://localhost:5173',
      'https://sawarnim.vercel.app',
      'https://swarniminotecs.com',
      'https://www.swarniminotecs.com',
    ];

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '5000', 10),
  DATABASE_URL: process.env.DATABASE_URL || '',
  DIRECT_URL: process.env.DIRECT_URL || process.env.DATABASE_URL || '',
  FRONTEND_ORIGIN: parsedCors,
  BACKEND_URL: process.env.BACKEND_URL || `http://localhost:${process.env.PORT || 5000}`,
  JWT_SECRET: process.env.JWT_SECRET || 'swarnim-inotecs-super-secure-admin-secret-2026',
  ADMIN_COOKIE_NAME: process.env.ADMIN_COOKIE_NAME || 'swarnim_admin_token',
  isProduction: process.env.NODE_ENV === 'production',
  
  // Phase 11: Email Configuration
  EMAIL_PROVIDER: process.env.EMAIL_PROVIDER || (process.env.RESEND_API_KEY ? 'resend' : 'mock'),
  RESEND_API_KEY: process.env.RESEND_API_KEY || '',
  EMAIL_FROM_NAME: process.env.EMAIL_FROM_NAME || 'Swarnim Inotecs',
  EMAIL_FROM_ADDRESS: process.env.EMAIL_FROM_ADDRESS || 'onboarding@resend.dev',
  ADMIN_NOTIFICATION_EMAIL: process.env.ADMIN_NOTIFICATION_EMAIL || 'admin@swarniminotecs.com',
  EMAIL_ENABLED: process.env.EMAIL_ENABLED !== 'false',
  RESEND_WEBHOOK_SECRET: process.env.RESEND_WEBHOOK_SECRET || '',
};

export function validateProductionEnv() {
  const missing: string[] = [];

  if (!env.DATABASE_URL) {
    missing.push('DATABASE_URL');
  }

  if (env.isProduction) {
    if (env.JWT_SECRET === 'swarnim-inotecs-super-secure-admin-secret-2026') {
      console.warn('⚠️  [SECURITY WARNING] Using default development JWT_SECRET in production! Please set a strong custom JWT_SECRET.');
    }
  }

  if (missing.length > 0) {
    console.error(`❌ [STARTUP FATAL ERROR] Missing required environment variables: ${missing.join(', ')}`);
    if (env.isProduction) {
      throw new Error(`Production startup aborted. Missing: ${missing.join(', ')}`);
    }
  }
}
