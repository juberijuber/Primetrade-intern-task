import app from './app';
import { env } from './config/env';
import prisma from './config/db';

const server = app.listen(env.PORT, () => {
  console.log(`\x1b[35m=========================================\x1b[0m`);
  console.log(`\x1b[36m🚀 Server running in ${env.NODE_ENV} mode\x1b[0m`);
  console.log(`\x1b[32m🔌 Listening at http://localhost:${env.PORT}\x1b[0m`);
  console.log(`\x1b[34m📖 Swagger API Docs: http://localhost:${env.PORT}/api-docs\x1b[0m`);
  console.log(`\x1b[35m=========================================\x1b[0m`);
});

// Handle graceful shutdown
const gracefulShutdown = async (signal: string) => {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  
  server.close(async () => {
    console.log('HTTP server closed.');
    
    try {
      await prisma.$disconnect();
      console.log('Database connection disconnected.');
      process.exit(0);
    } catch (err) {
      console.error('Error disconnecting database connection:', err);
      process.exit(1);
    }
  });
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
