export type Author = {
  id: number;
  displayName: string;
};

export type User = Author & {
  email: string;
  createdAt: string;
};

export type Post = {
  id: number;
  title: string;
  body: string;
  author: Author;
  commentsCount: number;
  createdAt: string;
};

export type Comment = {
  id: number;
  postId: number;
  body: string;
  author: Author;
  createdAt: string;
};

export type NewUser = {
  email: string;
  displayName: string;
};

export type UserChanges = Partial<NewUser>;

export type NewPost = {
  title: string;
  body: string;
  authorId: number;
};

export type PostChanges = Partial<Pick<NewPost, 'title' | 'body'>>;

export type NewComment = {
  postId: number;
  body: string;
  authorId: number;
};

export type PostOrder = 'new' | 'old' | 'title';

export type FeedOptions = {
  authorId?: number;
  search?: string;
  sort: PostOrder;
  limit: number;
  offset: number;
};
