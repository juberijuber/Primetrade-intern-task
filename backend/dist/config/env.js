"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
// Load environment variables from the appropriate location
// Check if running inside backend or root
dotenv_1.default.config({ path: path_1.default.resolve(process.cwd(), '.env') });
dotenv_1.default.config({ path: path_1.default.resolve(process.cwd(), '../.env') }); // fall back to parent directory if in backend/
exports.env = {
    PORT: parseInt(process.env.PORT || '5000', 10),
    NODE_ENV: process.env.NODE_ENV || 'development',
    DATABASE_URL: process.env.DATABASE_URL || '',
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || 'default_access_secret_12345!',
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'default_refresh_secret_98765!',
    JWT_ACCESS_EXPIRY: process.env.JWT_ACCESS_EXPIRY || '15m',
    JWT_REFRESH_EXPIRY: process.env.JWT_REFRESH_EXPIRY || '7d',
    CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:3000',
};
// Validate critical configuration variables
const requiredEnv = ['DATABASE_URL'];
if (exports.env.NODE_ENV === 'production') {
    requiredEnv.push('JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET');
}
for (const key of requiredEnv) {
    if (!process.env[key] && !exports.env[key]) {
        console.warn(`WARNING: Missing environment variable: ${key}`);
    }
}
