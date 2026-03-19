import express from 'express';
import { taskQueue } from '../queue/queue.js';

const app = express();
app.use(express.json());

app.post('/task', async (req, res) => {
  const { data } = req.body;

  await taskQueue.add('task', data, {
    attempts: 3,
    backoff: 5000,
  });

  res.json({ message: 'Task added!' });
});

app.listen(3000, () => {
  console.log('Producer running on port 3000');
});