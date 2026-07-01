"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const env_1 = require("./config/env");
const db_1 = __importDefault(require("./config/db"));
const server = app_1.default.listen(env_1.env.PORT, () => {
    console.log(`\x1b[35m=========================================\x1b[0m`);
    console.log(`\x1b[36m🚀 Server running in ${env_1.env.NODE_ENV} mode\x1b[0m`);
    console.log(`\x1b[32m🔌 Listening at http://localhost:${env_1.env.PORT}\x1b[0m`);
    console.log(`\x1b[34m📖 Swagger API Docs: http://localhost:${env_1.env.PORT}/api-docs\x1b[0m`);
    console.log(`\x1b[35m=========================================\x1b[0m`);
});
// Handle graceful shutdown
const gracefulShutdown = async (signal) => {
    console.log(`\nReceived ${signal}. Shutting down gracefully...`);
    server.close(async () => {
        console.log('HTTP server closed.');
        try {
            await db_1.default.$disconnect();
            console.log('Database connection disconnected.');
            process.exit(0);
        }
        catch (err) {
            console.error('Error disconnecting database connection:', err);
            process.exit(1);
        }
    });
};
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
