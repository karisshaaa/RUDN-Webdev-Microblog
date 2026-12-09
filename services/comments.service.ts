import * as comments from '../repositories/comments.repository.ts';
import * as posts from '../repositories/posts.repository.ts';
import * as users from '../repositories/users.repository.ts';
import type { NewComment } from '../types/domain.ts';
import { badRequest, notFound } from '../types/errors.ts';

export async function listComments(postId: number) {
  if (!await posts.exists(postId)) throw notFound('Post was not found');
  return comments.listForPost(postId);
}

export async function createComment(input: NewComment) {
  if (!await posts.exists(input.postId)) throw notFound('Post was not found');
  if (!await users.find(input.authorId)) throw badRequest('authorId does not match a user');
  return comments.add(input);
}

export async function updateComment(id: number, body: string) {
  const comment = await comments.change(id, body);
  if (!comment) throw notFound('Comment was not found');
  return comment;
}

export async function deleteComment(id: number): Promise<void> {
  if (!await comments.remove(id)) throw notFound('Comment was not found');
}
