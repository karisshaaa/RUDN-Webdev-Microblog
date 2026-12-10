import { pool } from '../db/pool.ts';
import type { Comment, NewComment } from '../types/domain.ts';

type CommentRow = {
  id: number;
  post_id: number;
  body: string;
  author_id: number;
  display_name: string;
  created_at: Date;
};

type IdRow = {
  id: number;
};

const joinedComment = `
  SELECT c.id, c.post_id, c.body, c.author_id, u.display_name, c.created_at
  FROM comments AS c
  JOIN users AS u ON u.id = c.author_id
`;

function toComment(row: CommentRow): Comment {
  return {
    id: row.id,
    postId: row.post_id,
    body: row.body,
    author: { id: row.author_id, displayName: row.display_name },
    createdAt: row.created_at.toISOString()
  };
}

export async function listForPost(postId: number): Promise<Comment[]> {
  const result = await pool.query<CommentRow>(
    `${joinedComment} WHERE c.post_id = $1 ORDER BY c.created_at ASC, c.id ASC`,
    [postId]
  );
  return result.rows.map(toComment);
}

export async function find(id: number): Promise<Comment | null> {
  const result = await pool.query<CommentRow>(`${joinedComment} WHERE c.id = $1`, [id]);
  return result.rows[0] ? toComment(result.rows[0]) : null;
}

export async function add(input: NewComment): Promise<Comment> {
  const result = await pool.query<IdRow>(
    `INSERT INTO comments (post_id, body, author_id)
     VALUES ($1, $2, $3)
     RETURNING id`,
    [input.postId, input.body, input.authorId]
  );
  const comment = await find(result.rows[0].id);
  if (!comment) throw new Error('Inserted comment was not found');
  return comment;
}

export async function change(id: number, body: string): Promise<Comment | null> {
  const result = await pool.query<IdRow>(
    `UPDATE comments SET body = $1 WHERE id = $2 RETURNING id`,
    [body, id]
  );
  return result.rows[0] ? find(result.rows[0].id) : null;
}

export async function remove(id: number): Promise<boolean> {
  const result = await pool.query('DELETE FROM comments WHERE id = $1', [id]);
  return result.rowCount === 1;
}
