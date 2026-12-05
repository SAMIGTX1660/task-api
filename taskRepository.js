import 'dotenv/config';
import pg from 'pg';
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
console.log('init started');
console.log('init done');

async function init() {
  console.log('init started');
  await pool.query(`CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    done BOOLEAN NOT NULL DEFAULT false
  )`);

const result = await pool.query(`SELECT COUNT(*) AS count FROM tasks`);
const count = Number(result.rows[0].count);

if (count === 0) {
  await pool.query(`INSERT INTO tasks (title, done) VALUES ($1, $2)`, ['Task 1', false]);
  await pool.query(`INSERT INTO tasks (title, done) VALUES ($1, $2)`, ['Task 2', false]);
  await pool.query(`INSERT INTO tasks (title, done) VALUES ($1, $2)`, ['Task 3', false]);
}
  console.log('init done');
}

export async function getAll() {
  const result = await pool.query(`SELECT * FROM tasks ORDER BY id`);
  return result.rows;
}

export async function getById(id) {
  const result = await pool.query(`SELECT * FROM tasks WHERE id = $1`, [id]);
  return result.rows[0];
}

export async function create(title) {
  const result = await pool.query(
    `INSERT INTO tasks (title, done) VALUES ($1, $2) RETURNING *`,
    [title, false]
  );
  return result.rows[0];
}

export async function update(id, title, done) {
  const result = await pool.query(
    `UPDATE tasks SET title = $1, done = $2 WHERE id = $3 RETURNING *`,
    [title, done, id]
  );
  return result.rows[0];
}

export async function remove(id) {
  const result = await pool.query(`DELETE FROM tasks WHERE id = $1`, [id]);
  return result.rowCount;
}

init().catch(console.error);