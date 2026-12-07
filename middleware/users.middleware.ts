import { validateBody, bodyObject, textField, trimmedText } from './validation.ts';
import { badRequest } from '../types/errors.ts';
import type { NewUser, UserChanges } from '../types/domain.ts';

function parseEmail(value: unknown): string {
  const email = trimmedText(value, 'email');
  const pieces = email.split('@');
  if (pieces.length !== 2 || pieces.some((part) => part.length === 0) || /\s/.test(email)) {
    throw badRequest('email must contain one @ sign with text on both sides');
  }

  return email;
}

function newUser(value: unknown): NewUser {
  const body = bodyObject(value);
  return {
    email: parseEmail(body.email),
    displayName: textField(body.displayName, 'displayName', 50)
  };
}

function userChanges(value: unknown): UserChanges {
  const body = bodyObject(value);
  const changes: UserChanges = {};

  if (Object.hasOwn(body, 'email')) changes.email = parseEmail(body.email);
  if (Object.hasOwn(body, 'displayName')) {
    changes.displayName = textField(body.displayName, 'displayName', 50);
  }

  if (Object.keys(changes).length === 0) {
    throw badRequest('Provide email or displayName to update');
  }

  return changes;
}

export const validateNewUser = validateBody(newUser);
export const validateUserChanges = validateBody(userChanges);
