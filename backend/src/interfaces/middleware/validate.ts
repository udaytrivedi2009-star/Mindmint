import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

import { AppError } from '../../application/errors/AppError';

export const validateBody = (schema: z.ZodType) => {
  return (
    req: Request,
    _res: Response,
    next: NextFunction
  ): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      next(
        new AppError(
          result.error.issues[0]?.message ?? 'Invalid request data.',
          400
        )
      );
      return;
    }

    req.body = result.data;
    next();
  };
};