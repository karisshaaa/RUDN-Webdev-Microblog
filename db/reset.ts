import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { pool } from './pool.ts';

const directory = new URL('./', import.meta.url);
const schema = await readFile(fileURLToPath(new URL('schema.sql', directory)), 'utf8');
const seed = await readFile(fileURLToPath(new URL('seed.sql', directory)), 'utf8');

try {
  await pool.query(schema);
  await pool.query(seed);
  process.stdout.write('Database schema and sample data are ready.\n');
} finally {
  await pool.end();
}
