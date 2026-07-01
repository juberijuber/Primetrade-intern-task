"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errors_1 = require("../utils/errors");
const env_1 = require("../config/env");
const errorHandler = (err, req, res, next) => {
    let statusCode = 500;
    let message = 'Internal Server Error';
    let details = null;
    // Check if it's our custom error
    if (err instanceof errors_1.AppError) {
        statusCode = err.statusCode;
        message = err.message;
    }
    // Handle Prisma Database Constraints
    else if (err.constructor.name === 'PrismaClientKnownRequestError') {
        const prismaErr = err;
        if (prismaErr.code === 'P2002') {
            statusCode = 409;
            const fields = prismaErr.meta?.target ? prismaErr.meta.target.join(', ') : 'fields';
            message = `Conflict: A record with this unique ${fields} already exists.`;
        }
        else if (prismaErr.code === 'P2025') {
            statusCode = 404;
            message = prismaErr.meta?.cause || 'Record not found.';
        }
        else {
            statusCode = 400;
            message = `Database Error: ${prismaErr.message}`;
        }
    }
    // Standard developer errors
    else {
        // Log unexpected errors
        console.error('[Unhandled Error]:', err);
        message = err.message || message;
    }
    // Format standard API response
    res.status(statusCode).json({
        success: false,
        message,
        data: env_1.env.NODE_ENV === 'development' ? { stack: err.stack, details } : null,
    });
};
exports.errorHandler = errorHandler;
