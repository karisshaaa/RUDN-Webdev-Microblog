import type { RequestHandler } from 'express';
import { badRequest } from '../types/errors.ts';

export type RequestBody = Record<string, unknown>;

export function bodyObject(value: unknown): RequestBody {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw badRequest('Request body must be a JSON object');
  }

  return value as RequestBody;
}

export function trimmedText(value: unknown, name: string): string {
  if (typeof value !== 'string') {
    throw badRequest(`${name} must be a string`);
  }

  const cleaned = value.trim();
  if (cleaned.length === 0) {
    throw badRequest(`${name} must not be empty`);
  }
  return cleaned;
}

export function textField(value: unknown, name: string, maxLength: number): string {
  const cleaned = trimmedText(value, name);
  if (cleaned.length > maxLength) {
    throw badRequest(`${name} must contain between 1 and ${maxLength} characters`);
  }

  return cleaned;
}

export function authorNumber(value: unknown): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 1) {
    throw badRequest('authorId must be a positive integer');
  }

  return value;
}

export function validateBody<T>(parse: (value: unknown) => T): RequestHandler {
  return (req, _res, next) => {
    try {
      req.body = parse(req.body);
      next();
    } catch (error) {
      next(error);
    }
  };
}
