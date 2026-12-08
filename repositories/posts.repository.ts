import { pool } from '../db/pool.ts';
import type { FeedOptions, NewPost, Post, PostChanges } from '../types/domain.ts';

type PostRow = {
  id: number;
  title: string;
  body: string;
  author_id: number;
  display_name: string;
  comments_count: number;
  created_at: Date;
};

const joinedPost = `
  SELECT p.id, p.title, p.body, p.author_id, u.display_name,
         COUNT(c.id)::integer AS comments_count, p.created_at
  FROM posts AS p
  JOIN users AS u ON u.id = p.author_id
  LEFT JOIN comments AS c ON c.post_id = p.id
`;

function toPost(row: PostRow): Post {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    author: { id: row.author_id, displayName: row.display_name },
    commentsCount: row.comments_count,
    createdAt: row.created_at.toISOString()
  };
}

export async function list(options: FeedOptions): Promise<Post[]> {
  const conditions: string[] = [];
  const values: (number | string)[] = [];

  if (options.authorId !== undefined) {
    values.push(options.authorId);
    conditions.push(`p.author_id = $${values.length}`);
  }
  if (options.search) {
    values.push(options.search);
    conditions.push(`STRPOS(LOWER(p.title), LOWER($${values.length})) > 0`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderBy = {
    new: 'p.created_at DESC, p.id DESC',
    old: 'p.created_at ASC, p.id ASC',
    title: 'p.title ASC, p.id ASC'
  }[options.sort];

  values.push(options.limit, options.offset);
  const result = await pool.query<PostRow>(
    `${joinedPost}
     ${whereClause}
     GROUP BY p.id, u.id
     ORDER BY ${orderBy}
     LIMIT $${values.length - 1} OFFSET $${values.length}`,
    values
  );
  return result.rows.map(toPost);
}

export async function find(id: number): Promise<Post | null> {
  const result = await pool.query<PostRow>(
    `${joinedPost} WHERE p.id = $1 GROUP BY p.id, u.id`,
    [id]
  );
  return result.rows[0] ? toPost(result.rows[0]) : null;
}

export async function add(input: NewPost): Promise<Post> {
  const result = await pool.query<PostRow>(
    `WITH inserted AS (
       INSERT INTO posts (title, body, author_id)
       VALUES ($1, $2, $3)
       RETURNING id
     )
     ${joinedPost}
     WHERE p.id = (SELECT id FROM inserted)
     GROUP BY p.id, u.id`,
    [input.title, input.body, input.authorId]
  );
  return toPost(result.rows[0]);
}

export async function change(id: number, input: PostChanges): Promise<Post | null> {
  const assignments: string[] = [];
  const values: string[] = [];

  if (input.title !== undefined) {
    values.push(input.title);
    assignments.push(`title = $${values.length}`);
  }
  if (input.body !== undefined) {
    values.push(input.body);
    assignments.push(`body = $${values.length}`);
  }

  values.push(String(id));
  const result = await pool.query<PostRow>(
    `WITH changed AS (
       UPDATE posts SET ${assignments.join(', ')} WHERE id = $${values.length}
       RETURNING id
     )
     ${joinedPost}
     WHERE p.id = (SELECT id FROM changed)
     GROUP BY p.id, u.id`,
    values
  );
  return result.rows[0] ? toPost(result.rows[0]) : null;
}

export async function remove(id: number): Promise<boolean> {
  const result = await pool.query('DELETE FROM posts WHERE id = $1', [id]);
  return result.rowCount === 1;
}

export async function exists(id: number): Promise<boolean> {
  const result = await pool.query('SELECT 1 FROM posts WHERE id = $1', [id]);
  return result.rowCount === 1;
}
