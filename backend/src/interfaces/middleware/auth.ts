import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

import { env } from '../../config/env';
import { Role } from '../../domain/entities/User';
import { AppError } from '../../application/errors/AppError';

interface JwtPayload {
  sub: string;
  role: Role;
}

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        role: Role;
      };
    }
  }
}

export const authMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith('Bearer ')) {
      throw new AppError('Authentication token is required.', 401);
    }

    const token = authorization.split(' ')[1];

    if (!token) {
      throw new AppError('Invalid authentication token.', 401);
    }

    const decoded = jwt.verify(token, env.JWT_SECRET);

    if (
      typeof decoded === 'string' ||
      !decoded.sub ||
      (decoded.role !== 'student' && decoded.role !== 'instructor')
    ) {
      throw new AppError('Invalid authentication token.', 401);
    }

    const payload = decoded as JwtPayload;

    req.user = {
      id: payload.sub,
      role: payload.role,
    };

    next();
  } catch (error) {
    if (error instanceof AppError) {
      next(error);
      return;
    }

    if (error instanceof jwt.JsonWebTokenError) {
      next(new AppError('Invalid or expired authentication token.', 401));
      return;
    }

    next(error);
  }
};