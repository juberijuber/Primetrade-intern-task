import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { BadRequestError } from '../utils/errors';

export const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors
      .array()
      .map((err) => `${err.type === 'field' ? err.path : 'param'}: ${err.msg}`)
      .join('; ');
    throw new BadRequestError(`Validation failed: ${messages}`);
  }
  next();
};
