import { Request, Response, NextFunction } from 'express';

import { AppError } from '../../application/errors/AppError';

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
    return;
  }

  console.error('Unexpected server error:', error);

  res.status(500).json({
    success: false,
    message: 'Internal server error.',
  });
};