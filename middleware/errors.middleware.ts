import type { ErrorRequestHandler, RequestHandler } from 'express';
import { HttpError } from '../types/errors.ts';

export const notFoundHandler: RequestHandler = (_req, _res, next) => {
  next(new HttpError(404, 'Route was not found'));
};

function isMalformedJson(error: unknown): boolean {
  return error instanceof SyntaxError
    && typeof error === 'object'
    && error !== null
    && 'status' in error
    && error.status === 400;
}

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  if (error instanceof HttpError) {
    res.status(error.status).json({ error: error.message });
    return;
  }

  if (isMalformedJson(error)) {
    res.status(400).json({ error: 'Request body contains invalid JSON' });
    return;
  }

  res.status(500).json({ error: 'Internal server error' });
};
