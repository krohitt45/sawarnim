import { checkDatabaseConnection } from '../config/database.js';

export async function getHealthStatus() {
  const isDbHealthy = await checkDatabaseConnection();

  return {
    status: isDbHealthy ? 'healthy' : 'degraded',
    service: 'Swarnim Inotecs API',
    version: '1.0.0',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    database: {
      status: isDbHealthy ? 'connected' : 'disconnected',
    },
  };
}
