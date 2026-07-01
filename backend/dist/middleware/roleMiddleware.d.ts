import { Request, Response, NextFunction } from 'express';
import { Role } from '@prisma/client';
export declare const authorize: (...allowedRoles: Role[]) => (req: Request, res: Response, next: NextFunction) => void;
