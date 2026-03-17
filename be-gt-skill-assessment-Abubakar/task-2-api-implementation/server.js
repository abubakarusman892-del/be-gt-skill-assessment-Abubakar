const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Fake list of tasks (in computer memory, gone when we stop the program)
let tasks = [];
let nextTaskId = 1;

// This checks who is using the API (we pretend user sends their id in header)
app.use((req, res, next) => {
  const userId = req.headers['x-user-id'];
  if (!userId) {
    return res.status(401).json({ error: 'Please send x-user-id header' });
  }
  req.currentUser = parseInt(userId);
  next();
});

// 1. Create a new task
app.post('/tasks', (req, res) => {
  const { title, priority = 'medium', assignedTo, assignedBy } = req.body;

  // Basic check
  if (!title  !assignedTo  assignedBy !== req.currentUser) {
    return res.status(400).json({ error: 'Missing title, assignedTo, or assignedBy must be you' });
  }

  const newTask = {
    id: nextTaskId++,
    title,
    priority,
    status: 'pending',
    assignedTo: parseInt(assignedTo),
    assignedBy: req.currentUser,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// 2. Get all tasks (can filter a little)
app.get('/tasks', (req, res) => {
  let result = tasks;

  if (req.query.assignedTo) {
    result = result.filter(t => t.assignedTo === parseInt(req.query.assignedTo));
  }
  if (req.query.status) {
    result = result.filter(t => t.status === req.query.status);
  }

  res.json(result);
});

// 3. Update task details (only assigner)
app.patch('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  if (task.assignedBy !== req.currentUser) {
    return res.status(403).json({ error: 'Only the person who assigned can edit' });
  }

  if (req.body.title) task.title = req.body.title;
  if (req.body.priority) task.priority = req.body.priority;

  res.json(task);
});

// 4. Update status (only assignee)
app.patch('/tasks/:id/status', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  if (task.assignedTo !== req.currentUser) {
    return res.status(403).json({ error: 'Only the assigned person can change status' });
  }

  const newStatus = req.body.status;
  if (!['pending', 'in-progress', 'completed'].includes(newStatus)) {
    return res.status(400).json({ error: 'Status must be pending, in-progress or completed' });
  }

  task.status = newStatus;
  res.json(task);
});

// 5. Unassign (only assigner)
app.patch('/tasks/:id/unassign', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  if (task.assignedBy !== req.currentUser) return res.status(403).json({ error: 'Only assigner can unassign' });

  task.assignedTo = null;
  res.json(task);
});

// 6. Delete (only assigner)
app.delete('/tasks/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Task not found' });

  const task = tasks[index];
  if (task.assignedBy !== req.currentUser) return res.status(403).json({ error: 'Only assigner can delete' });

  tasks.splice(index, 1);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Simple Task API running at http://localhost:${port}`);
});