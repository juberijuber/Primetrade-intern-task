"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const env_1 = require("./config/env");
const loggerMiddleware_1 = require("./middleware/loggerMiddleware");
const errorMiddleware_1 = require("./middleware/errorMiddleware");
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const productRoutes_1 = __importDefault(require("./routes/productRoutes"));
const swagger_1 = require("./docs/swagger");
const errors_1 = require("./utils/errors");
const app = (0, express_1.default)();
// Security Headers
app.use((0, helmet_1.default)());
// CORS configuration supporting credentials (cookies)
app.use((0, cors_1.default)({
    origin: env_1.env.CLIENT_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));
// Body Parsers
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Custom Cookie Parser Middleware
app.use((req, res, next) => {
    const cookieHeader = req.headers.cookie;
    const cookies = {};
    if (cookieHeader) {
        cookieHeader.split(';').forEach((cookie) => {
            const [key, ...valueParts] = cookie.split('=');
            if (key) {
                cookies[key.trim()] = decodeURIComponent(valueParts.join('='));
            }
        });
    }
    // Assign to req.cookies (cast as any to bypass TS type strictness if needed, but it should work)
    req.cookies = cookies;
    next();
});
// Request Logger
app.use(loggerMiddleware_1.loggerMiddleware);
// Rate Limiter to prevent brute force/DDoS
const limiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: 'Too many requests from this IP, please try again after 15 minutes',
        data: null,
    },
});
app.use('/api/', limiter);
// Swagger Documentation
app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.swaggerSpec));
// API Health Check
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is healthy',
        data: {
            uptime: process.uptime(),
            timestamp: new Date(),
        },
    });
});
// API Routes
app.use('/api/v1/auth', authRoutes_1.default);
app.use('/api/v1/products', productRoutes_1.default);
// Fallback for unmatched routes
app.use('*', (req, res) => {
    throw new errors_1.NotFoundError(`Endpoint ${req.originalUrl} not found`);
});
// Global Error Handler
app.use(errorMiddleware_1.errorHandler);
exports.default = app;
