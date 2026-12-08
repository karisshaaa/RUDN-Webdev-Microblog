import * as posts from '../repositories/posts.repository.ts';
import * as users from '../repositories/users.repository.ts';
import type { FeedOptions, NewPost, PostChanges } from '../types/domain.ts';
import { badRequest, notFound } from '../types/errors.ts';

export const listPosts = (options: FeedOptions) => posts.list(options);

export async function getPost(id: number) {
  const post = await posts.find(id);
  if (!post) throw notFound('Post was not found');
  return post;
}

export async function createPost(input: NewPost) {
  if (!await users.find(input.authorId)) throw badRequest('authorId does not match a user');
  return posts.add(input);
}

export async function updatePost(id: number, input: PostChanges) {
  const post = await posts.change(id, input);
  if (!post) throw notFound('Post was not found');
  return post;
}

export async function deletePost(id: number): Promise<void> {
  if (!await posts.remove(id)) throw notFound('Post was not found');
}

export const postExists = posts.exists;
