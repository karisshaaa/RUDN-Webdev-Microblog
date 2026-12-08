import type { RequestHandler } from 'express';
import { validateBody, bodyObject, textField, authorNumber } from './validation.ts';
import { badRequest } from '../types/errors.ts';
import type { NewPost, PostChanges } from '../types/domain.ts';

function parseNewPost(value: unknown): NewPost {
  const body = bodyObject(value);
  return {
    title: textField(body.title, 'title', 100),
    body: textField(body.body, 'body', 5000),
    authorId: authorNumber(body.authorId)
  };
}

function parsePostChanges(value: unknown): PostChanges {
  const body = bodyObject(value);
  const changes: PostChanges = {};

  if (Object.hasOwn(body, 'title')) changes.title = textField(body.title, 'title', 100);
  if (Object.hasOwn(body, 'body')) changes.body = textField(body.body, 'body', 5000);
  if (Object.keys(changes).length === 0) {
    throw badRequest('Provide title or body to update');
  }

  return changes;
}

export const validateNewPost: RequestHandler = validateBody(parseNewPost);
export const validatePostChanges: RequestHandler = validateBody(parsePostChanges);
