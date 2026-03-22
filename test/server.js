/**
 * Express.js Demo Application
 * A simple REST API for task management
 */

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Serve static files
app.use('/static', express.static(path.join(__dirname, 'static')));

// In-memory database
let tasks = [
  {
    id: 1,
    title: 'Setup development environment',
    description: 'Install Node.js, Docker, and Git',
    status: 'completed',
    priority: 'high',
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Write API documentation',
    description: 'Document all REST API endpoints',
    status: 'in-progress',
    priority: 'medium',
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    title: 'Deploy to production',
    description: 'Deploy application to Kubernetes cluster',
    status: 'pending',
    priority: 'high',
    createdAt: new Date().toISOString()
  }
];

let nextId = 4;

// Routes

/**
 * Root endpoint - Serve web UI
 */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'static', 'index.html'));
});

/**
 * Health check endpoint
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'task-api',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

/**
 * Get all tasks
 * Query params: status, priority
 */
app.get('/api/tasks', (req, res) => {
  let filteredTasks = tasks;

  // Filter by status
  if (req.query.status) {
    filteredTasks = filteredTasks.filter(
      task => task.status === req.query.status
    );
  }

  // Filter by priority
  if (req.query.priority) {
    filteredTasks = filteredTasks.filter(
      task => task.priority === req.query.priority
    );
  }

  res.json({
    total: filteredTasks.length,
    tasks: filteredTasks
  });
});

/**
 * Get a specific task by ID
 */
app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));

  if (!task) {
    return res.status(404).json({
      error: 'Task not found',
      id: req.params.id
    });
  }

  res.json(task);
});

/**
 * Create a new task
 */
app.post('/api/tasks', (req, res) => {
  const { title, description, priority } = req.body;

  // Validation
  if (!title) {
    return res.status(400).json({
      error: 'Title is required'
    });
  }

  const newTask = {
    id: nextId++,
    title,
    description: description || '',
    status: 'pending',
    priority: priority || 'medium',
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);

  res.status(201).json({
    message: 'Task created successfully',
    task: newTask
  });
});

/**
 * Update a task
 */
app.put('/api/tasks/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));

  if (taskIndex === -1) {
    return res.status(404).json({
      error: 'Task not found',
      id: req.params.id
    });
  }

  const { title, description, status, priority } = req.body;

  // Update task
  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title: title || tasks[taskIndex].title,
    description: description !== undefined ? description : tasks[taskIndex].description,
    status: status || tasks[taskIndex].status,
    priority: priority || tasks[taskIndex].priority,
    updatedAt: new Date().toISOString()
  };

  res.json({
    message: 'Task updated successfully',
    task: tasks[taskIndex]
  });
});

/**
 * Delete a task
 */
app.delete('/api/tasks/:id', (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));

  if (taskIndex === -1) {
    return res.status(404).json({
      error: 'Task not found',
      id: req.params.id
    });
  }

  const deletedTask = tasks.splice(taskIndex, 1)[0];

  res.json({
    message: 'Task deleted successfully',
    task: deletedTask
  });
});

/**
 * Get statistics
 */
app.get('/api/stats', (req, res) => {
  const stats = {
    total: tasks.length,
    byStatus: {
      completed: tasks.filter(t => t.status === 'completed').length,
      'in-progress': tasks.filter(t => t.status === 'in-progress').length,
      pending: tasks.filter(t => t.status === 'pending').length
    },
    byPriority: {
      high: tasks.filter(t => t.priority === 'high').length,
      medium: tasks.filter(t => t.priority === 'medium').length,
      low: tasks.filter(t => t.priority === 'low').length
    }
  };

  res.json(stats);
});

/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    path: req.path
  });
});

/**
 * Error handler
 */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Task Management API running on port ${PORT}`);
  console.log(`📚 API Docs: http://localhost:${PORT}/`);
  console.log(`❤️  Health Check: http://localhost:${PORT}/health`);
});
