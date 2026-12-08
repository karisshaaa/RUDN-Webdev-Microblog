import type { RequestHandler } from 'express';
import * as posts from '../services/posts.service.ts';
import { badRequest } from '../types/errors.ts';
import type { FeedOptions, NewPost, PostChanges, PostOrder } from '../types/domain.ts';

function pathId(value: string | string[]): number {
  if (typeof value !== 'string' || !/^\d+$/.test(value)) {
    throw badRequest('id must be a positive integer');
  }
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) throw badRequest('id must be a positive integer');
  return id;
}

function queryString(value: unknown, key: string): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string') throw badRequest(`${key} must be a single value`);
  return value;
}

function positiveQuery(value: string | undefined, key: string): number | undefined {
  if (value === undefined) return undefined;
  if (!/^\d+$/.test(value)) throw badRequest(`${key} must be a positive integer`);
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1) {
    throw badRequest(`${key} must be a positive integer`);
  }
  return number;
}

function feedOptions(query: Record<string, unknown>): FeedOptions {
  const authorId = positiveQuery(queryString(query.authorId, 'authorId'), 'authorId');
  const rawSearch = queryString(query.q, 'q');
  const search = rawSearch?.trim() || undefined;
  const rawSort = queryString(query.sort, 'sort') ?? 'new';
  if (rawSort !== 'new' && rawSort !== 'old' && rawSort !== 'title') {
    throw badRequest('sort must be new, old, or title');
  }

  const limit = positiveQuery(queryString(query.limit, 'limit'), 'limit') ?? 10;
  if (limit > 50) throw badRequest('limit must be between 1 and 50');
  const page = positiveQuery(queryString(query.page, 'page'), 'page') ?? 1;
  const offset = (page - 1) * limit;
  if (!Number.isSafeInteger(offset)) throw badRequest('page is too large');

  return {
    authorId,
    search,
    sort: rawSort as PostOrder,
    limit,
    offset
  };
}

export const listPosts: RequestHandler = async (req, res) => {
  res.json(await posts.listPosts(feedOptions(req.query)));
};

export const getPost: RequestHandler = async (req, res) => {
  res.json(await posts.getPost(pathId(req.params.id)));
};

export const createPost: RequestHandler = async (req, res) => {
  const post = await posts.createPost(req.body as NewPost);
  res.status(201).json(post);
};

export const updatePost: RequestHandler = async (req, res) => {
  const post = await posts.updatePost(pathId(req.params.id), req.body as PostChanges);
  res.json(post);
};

export const deletePost: RequestHandler = async (req, res) => {
  await posts.deletePost(pathId(req.params.id));
  res.status(204).end();
};
