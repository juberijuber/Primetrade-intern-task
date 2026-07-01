import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import { env } from '../config/env';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let statusCode = 500;
  let message = 'Internal Server Error';
  let details: any = null;

  // Check if it's our custom error
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  } 
  // Handle Prisma Database Constraints
  else if (err.constructor.name === 'PrismaClientKnownRequestError') {
    const prismaErr = err as any;
    if (prismaErr.code === 'P2002') {
      statusCode = 409;
      const fields = prismaErr.meta?.target ? (prismaErr.meta.target as string[]).join(', ') : 'fields';
      message = `Conflict: A record with this unique ${fields} already exists.`;
    } else if (prismaErr.code === 'P2025') {
      statusCode = 404;
      message = prismaErr.meta?.cause || 'Record not found.';
    } else {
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
    data: env.NODE_ENV === 'development' ? { stack: err.stack, details } : null,
  });
};
