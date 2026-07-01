"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loggerMiddleware = void 0;
const loggerMiddleware = (req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        const { method, originalUrl, ip } = req;
        const { statusCode } = res;
        let color = '\x1b[32m'; // Green for 2xx
        if (statusCode >= 300 && statusCode < 400) {
            color = '\x1b[36m'; // Cyan for 3xx
        }
        else if (statusCode >= 400 && statusCode < 500) {
            color = '\x1b[33m'; // Yellow for 4xx
        }
        else if (statusCode >= 500) {
            color = '\x1b[31m'; // Red for 5xx
        }
        const reset = '\x1b[0m';
        console.log(`[API Request] ${color}${method}${reset} ${originalUrl} - Status: ${color}${statusCode}${reset} - IP: ${ip} - Time: ${duration}ms`);
    });
    next();
};
exports.loggerMiddleware = loggerMiddleware;
