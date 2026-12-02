import express, { Express } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { logger } from './utils/logger.js';
import apiRouter from './routes/index.js';
import { handleGetHealth, handleGetDbHealth } from './controllers/health.controller.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFoundHandler } from './middleware/notFound.js';

export function createApp(): Express {
  const app = express();

  // 1. Security Headers
  app.use(
    helmet({
      contentSecurityPolicy: false, // Keep flexible for API
      crossOriginEmbedderPolicy: false,
      hsts: env.isProduction
        ? {
            maxAge: 31536000,
            includeSubDomains: true,
            preload: true,
          }
        : false,
    }),
  );

  // 2. CORS Configuration
  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow requests with no origin (e.g. mobile apps, curl, server-to-server)
        if (!origin) return callback(null, true);

        // Check configured origins or Vercel preview deploys / localhost in dev
        const isAllowed =
          env.FRONTEND_ORIGIN.includes(origin) ||
          origin.includes('sawarnim.vercel.app') ||
          origin.includes('swarniminotecs.com') ||
          (!env.isProduction && (origin.includes('localhost') || origin.includes('127.0.0.1')));

        if (isAllowed) {
          callback(null, true);
        } else {
          logger.warn(`CORS blocked for origin: ${origin}`);
          callback(new Error(`CORS origin not allowed: ${origin}`));
        }
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    }),
  );

  // 3. Body & Cookie Parsers
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser());

  // 4. Request Logging
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      if (req.originalUrl !== '/api/v1/health') {
        logger.info(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
      }
    });
    next();
  });

  // 5. Root Welcome & Direct Health Routes
  app.get('/', (_req, res) => {
    res.json({
      name: 'Swarnim Inotecs REST API',
      version: '1.0.0',
      description: 'Official API for Swarnim Inotecs — Technology Education for Classes 6-12',
      documentation: '/api/v1/health',
      tagline: "Don't Just Learn Technology. Build It.",
    });
  });

  app.get('/health', handleGetHealth);
  app.get('/health/db', handleGetDbHealth);

  // 6. Mount API v1 Routes
  app.use('/api/v1', apiRouter);

  // 7. 404 Route Handler
  app.use(notFoundHandler);

  // 8. Global Error Handler
  app.use(errorHandler);

  return app;
}
