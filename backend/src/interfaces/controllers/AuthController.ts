import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';

import { AuthService } from '../../application/services/AuthService';
import { AppError } from '../../application/errors/AppError';

const registerSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.'),
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must contain at least 8 characters.'),
});

const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  register = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const validation = registerSchema.safeParse(req.body);

      if (!validation.success) {
        throw new AppError(
          validation.error.issues[0]?.message ?? 'Invalid registration data.',
          400
        );
      }

      const result = await this.authService.register(validation.data);

      res.status(201).json({
        success: true,
        message: 'Registration successful.',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const validation = loginSchema.safeParse(req.body);

      if (!validation.success) {
        throw new AppError(
          validation.error.issues[0]?.message ?? 'Invalid login data.',
          400
        );
      }

      const result = await this.authService.login(validation.data);

      res.status(200).json({
        success: true,
        message: 'Login successful.',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}