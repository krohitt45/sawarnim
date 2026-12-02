import { createApp } from './app.js';
import { env, validateProductionEnv } from './config/env.js';
import { prisma, checkDatabaseConnection } from './config/database.js';
import { logger } from './utils/logger.js';

// Validate environment variables on startup
validateProductionEnv();

const app = createApp();

const server = app.listen(env.PORT, async () => {
  logger.info(`=======================================================`);
  logger.info(`🚀 Swarnim Inotecs API Server running on port ${env.PORT}`);
  logger.info(`🌐 Environment: ${env.NODE_ENV}`);
  logger.info(`🔗 Base API URL: http://localhost:${env.PORT}/api/v1`);
  logger.info(`=======================================================`);

  // Test DB connection
  const dbConnected = await checkDatabaseConnection();
  if (dbConnected) {
    logger.info(`✅ Successfully connected to Neon PostgreSQL Database.`);
  } else {
    logger.error(`❌ Failed to connect to Database. Please verify DATABASE_URL.`);
  }
});

// Graceful shutdown
async function gracefulShutdown(signal: string) {
  logger.info(`Received ${signal}. Shutting down gracefully...`);
  server.close(async () => {
    logger.info('HTTP server closed.');
    await prisma.$disconnect();
    logger.info('Database client disconnected.');
    process.exit(0);
  });

  // Force close after 10s
  setTimeout(() => {
    logger.error('Could not close connections in time, forcefully shutting down.');
    process.exit(1);
  }, 10000);
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
