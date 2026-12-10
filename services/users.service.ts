import * as users from '../repositories/users.repository.ts';
import type { NewUser, UserChanges } from '../types/domain.ts';
import { conflict, isPostgresCode, notFound } from '../types/errors.ts';

export const listUsers = users.list;

export async function getUser(id: number) {
  const user = await users.find(id);
  if (!user) throw notFound('User was not found');
  return user;
}

export async function createUser(input: NewUser) {
  try {
    return await users.add(input);
  } catch (error) {
    if (isPostgresCode(error, '23505')) throw conflict('Email is already in use');
    throw error;
  }
}

export async function updateUser(id: number, input: UserChanges) {
  try {
    const user = await users.change(id, input);
    if (!user) throw notFound('User was not found');
    return user;
  } catch (error) {
    if (isPostgresCode(error, '23505')) throw conflict('Email is already in use');
    throw error;
  }
}

export async function deleteUser(id: number): Promise<void> {
  if (!await users.remove(id)) throw notFound('User was not found');
}

export async function userExists(id: number): Promise<boolean> {
  return (await users.find(id)) !== null;
}
