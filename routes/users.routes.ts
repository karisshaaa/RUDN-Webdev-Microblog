import { Router } from 'express';
import * as controller from '../controllers/users.controller.ts';
import { validateNewUser, validateUserChanges } from '../middleware/users.middleware.ts';

export const usersRouter = Router();

usersRouter.get('/', controller.listUsers);
usersRouter.get('/:id', controller.getUser);
usersRouter.post('/', validateNewUser, controller.createUser);
usersRouter.patch('/:id', validateUserChanges, controller.updateUser);
usersRouter.delete('/:id', controller.deleteUser);
