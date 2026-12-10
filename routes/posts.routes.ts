import { Router } from 'express';
import * as controller from '../controllers/posts.controller.ts';
import { validateNewPost, validatePostChanges } from '../middleware/posts.middleware.ts';

export const postsRouter = Router();

postsRouter.get('/', controller.listPosts);
postsRouter.get('/:id', controller.getPost);
postsRouter.post('/', validateNewPost, controller.createPost);
postsRouter.patch('/:id', validatePostChanges, controller.updatePost);
postsRouter.delete('/:id', controller.deletePost);
