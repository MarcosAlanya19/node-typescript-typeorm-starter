import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

interface ValidationSchemas {
  body?: z.ZodTypeAny;
  params?: z.ZodTypeAny;
  query?: z.ZodTypeAny;
}

export const validate = (schemas: ValidationSchemas) => {
  if (!schemas.body && !schemas.params && !schemas.query) {
    throw new Error('At least one validation schema must be provided');
  }

  return (req: Request, res: Response, next: NextFunction): void => {
    const errors: Record<string, unknown> = {};

    if (schemas.body) {
      const result = schemas.body.safeParse(req.body);
      if (!result.success) {
        errors.body = result.error.errors;
      } else {
        Object.assign(req.body as any, result.data);
      }
    }

    if (schemas.params) {
      const result = schemas.params.safeParse(req.params);
      if (!result.success) {
        errors.params = result.error.errors;
      } else {
        Object.assign(req.params as any, result.data);
      }
    }

    if (schemas.query) {
      const result = schemas.query.safeParse(req.query);
      if (!result.success) {
        errors.query = result.error.errors;
      } else {
        Object.assign(req.query as any, result.data);
      }
    }

    if (Object.keys(errors).length > 0) {
      return next(new AppError('Validation failed', 400, errors, 'ValidationError'));
    }

    next();
  };
};
