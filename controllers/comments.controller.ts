import type { RequestHandler } from 'express';
import * as comments from '../services/comments.service.ts';
import { badRequest } from '../types/errors.ts';
import type { NewComment } from '../types/domain.ts';

function pathId(value: string | string[], label: string): number {
  if (typeof value !== 'string' || !/^\d+$/.test(value)) {
    throw badRequest(`${label} must be a positive integer`);
  }
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) {
    throw badRequest(`${label} must be a positive integer`);
  }
  return id;
}

export const listComments: RequestHandler = async (req, res) => {
  const postId = pathId(req.params.postId, 'postId');
  res.json(await comments.listComments(postId));
};

export const createComment: RequestHandler = async (req, res) => {
  const postId = pathId(req.params.postId, 'postId');
  const input = req.body as Pick<NewComment, 'body' | 'authorId'>;
  const comment = await comments.createComment({ ...input, postId });
  res.status(201).json(comment);
};

export const updateComment: RequestHandler = async (req, res) => {
  const id = pathId(req.params.id, 'id');
  const body = (req.body as Pick<NewComment, 'body'>).body;
  res.json(await comments.updateComment(id, body));
};

export const deleteComment: RequestHandler = async (req, res) => {
  await comments.deleteComment(pathId(req.params.id, 'id'));
  res.status(204).end();
};
