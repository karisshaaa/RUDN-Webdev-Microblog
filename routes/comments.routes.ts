import { Router } from 'express';
import * as controller from '../controllers/comments.controller.ts';
import { validateCommentChanges, validateNewComment } from '../middleware/comments.middleware.ts';

export const commentsRouter = Router();

commentsRouter.get('/posts/:postId/comments', controller.listComments);
commentsRouter.post('/posts/:postId/comments', validateNewComment, controller.createComment);
commentsRouter.patch('/comments/:id', validateCommentChanges, controller.updateComment);
commentsRouter.delete('/comments/:id', controller.deleteComment);
