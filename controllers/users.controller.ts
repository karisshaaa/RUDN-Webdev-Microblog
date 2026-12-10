import type { RequestHandler } from 'express';
import * as users from '../services/users.service.ts';
import { badRequest } from '../types/errors.ts';
import type { NewUser, UserChanges } from '../types/domain.ts';

function idFromPath(value: string | string[]): number {
  if (typeof value !== 'string' || !/^\d+$/.test(value)) {
    throw badRequest('id must be a positive integer');
  }
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) throw badRequest('id must be a positive integer');
  return id;
}

export const listUsers: RequestHandler = async (_req, res) => {
  res.json(await users.listUsers());
};

export const getUser: RequestHandler = async (req, res) => {
  res.json(await users.getUser(idFromPath(req.params.id)));
};

export const createUser: RequestHandler = async (req, res) => {
  const user = await users.createUser(req.body as NewUser);
  res.status(201).json(user);
};

export const updateUser: RequestHandler = async (req, res) => {
  const user = await users.updateUser(idFromPath(req.params.id), req.body as UserChanges);
  res.json(user);
};

export const deleteUser: RequestHandler = async (req, res) => {
  await users.deleteUser(idFromPath(req.params.id));
  res.status(204).end();
};
