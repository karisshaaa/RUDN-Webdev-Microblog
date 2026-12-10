import express from 'express';
import { commentsRouter } from './routes/comments.routes.ts';
import { postsRouter } from './routes/posts.routes.ts';
import { usersRouter } from './routes/users.routes.ts';
import { errorHandler, notFoundHandler } from './middleware/errors.middleware.ts';

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(express.json());
app.use('/users', usersRouter);
app.use('/posts', postsRouter);
app.use(commentsRouter);
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(port, () => {
  process.stdout.write(`Microblog API listening on port ${port}\n`);
});
