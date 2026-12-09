import type { RequestHandler } from 'express';
import type { ZodType } from 'zod';
import { ValidationError } from '../../domain/errors.js';

interface Schemas {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
}

/**
 * Parses and replaces req.body / req.params with validated values; 400 on failure.
 * Express 5 makes req.query read-only, so the parsed query lands on res.locals.query instead.
 */
export function validate(schemas: Schemas): RequestHandler {
  return (req, res, next) => {
    for (const part of ['body', 'params', 'query'] as const) {
      const schema = schemas[part];
      if (!schema) continue;
      const result = schema.safeParse(req[part] ?? {});
      if (!result.success) {
        const detail = result.error.issues.map((i) => `${i.path.join('.') || part}: ${i.message}`).join('; ');
        throw new ValidationError(detail);
      }
      if (part === 'query') res.locals.query = result.data;
      else (req as unknown as Record<string, unknown>)[part] = result.data;
    }
    next();
  };
}
