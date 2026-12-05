import express from 'express';
import swaggerUi from 'swagger-ui-express';
import openapiSpec from './openapi.json' with { type: 'json' };
const app = express();
app.use(express.json());
const port = 3000;
import { getAll, getById, create, update, remove } from './taskRepository.js';

app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiSpec));

app.get('/', async (req, res) => {
  const tasks = await getAll();
  res.json(tasks);
});

app.get('/health', (req, res) => {
  res.json({"status": "ok"});
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

app.get('/tasks', async (req, res) => {
  const tasks = await getAll();
  res.json(tasks);
});

app.get('/tasks/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(404).json({ error: `Task ${req.params.id} not found` });
  }
  const task = await getById(id);
  if (!task) {
    return res.status(404).json({ error: `Task ${req.params.id} not found` });
  }
  res.json(task);
});

app.post('/tasks', async (req, res) => {
  const { title } = req.body;
  if (typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Task title is required' });
  }
  const task = await create(title.trim());
  res.status(201).json(task);
});

app.put('/tasks/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
  return res.status(404).json({ error: `Task ${req.params.id} not found` });
}
  const task = await getById(id);
  if (!task) {
    return res.status(404).json({ error: `Task ${req.params.id} not found` });
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Request body must include title or done' });
  }

  const fields = Object.keys(body);
  if (
    fields.length === 0 ||
    fields.some(field => field !== 'title' && field !== 'done') ||
    ('title' in body && (typeof body.title !== 'string' || body.title.trim() === '')) ||
    ('done' in body && typeof body.done !== 'boolean')
  ) {
    return res.status(400).json({ error: 'Request body must include a valid title or done value' });
  }

  const newTitle = 'title' in body ? body.title.trim() : task.title;
const newDone = 'done' in body ? body.done : task.done;
const updated = await update(id, newTitle, newDone);
res.json(updated);
});

app.delete('/tasks/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(404).json({ error: `Task ${req.params.id} not found` });
  }
  const count = await remove(id);
  if (count === 0) {
    return res.status(404).json({ error: `Task ${req.params.id} not found` });
  }
  res.status(204).end();
});