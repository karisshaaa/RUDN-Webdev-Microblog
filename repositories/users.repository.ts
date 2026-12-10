import { pool } from '../db/pool.ts';
import type { NewUser, User, UserChanges } from '../types/domain.ts';

type UserRow = {
  id: number;
  email: string;
  display_name: string;
  created_at: Date;
};

function fromRow(row: UserRow): User {
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    createdAt: row.created_at.toISOString()
  };
}

export async function list(): Promise<User[]> {
  const result = await pool.query<UserRow>(
    'SELECT id, email, display_name, created_at FROM users ORDER BY id ASC'
  );
  return result.rows.map(fromRow);
}

export async function find(id: number): Promise<User | null> {
  const result = await pool.query<UserRow>(
    'SELECT id, email, display_name, created_at FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0] ? fromRow(result.rows[0]) : null;
}

export async function add(input: NewUser): Promise<User> {
  const result = await pool.query<UserRow>(
    `INSERT INTO users (email, display_name)
     VALUES ($1, $2)
     RETURNING id, email, display_name, created_at`,
    [input.email, input.displayName]
  );
  return fromRow(result.rows[0]);
}

export async function change(id: number, input: UserChanges): Promise<User | null> {
  const assignments: string[] = [];
  const values: string[] = [];

  if (input.email !== undefined) {
    values.push(input.email);
    assignments.push(`email = $${values.length}`);
  }
  if (input.displayName !== undefined) {
    values.push(input.displayName);
    assignments.push(`display_name = $${values.length}`);
  }

  values.push(String(id));
  const result = await pool.query<UserRow>(
    `UPDATE users SET ${assignments.join(', ')} WHERE id = $${values.length}
     RETURNING id, email, display_name, created_at`,
    values
  );
  return result.rows[0] ? fromRow(result.rows[0]) : null;
}

export async function remove(id: number): Promise<boolean> {
  const result = await pool.query('DELETE FROM users WHERE id = $1', [id]);
  return result.rowCount === 1;
}
