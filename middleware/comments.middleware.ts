import type { RequestHandler } from 'express';
import { validateBody, bodyObject, textField, authorNumber } from './validation.ts';
import type { NewComment } from '../types/domain.ts';

type CommentBody = Pick<NewComment, 'body' | 'authorId'>;

function parseNewComment(value: unknown): CommentBody {
  const body = bodyObject(value);
  return {
    body: textField(body.body, 'body', 1000),
    authorId: authorNumber(body.authorId)
  };
}

function parseCommentChanges(value: unknown): Pick<CommentBody, 'body'> {
  const body = bodyObject(value);
  return { body: textField(body.body, 'body', 1000) };
}

export const validateNewComment: RequestHandler = validateBody(parseNewComment);
export const validateCommentChanges: RequestHandler = validateBody(parseCommentChanges);
