/**
 * Main Server File
 * Entry point for the Todo API application
 */

const express = require('express');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');
const todoRoutes = require('./routes/todoRoutes');

const app = express();
const PORT = 5000;

/**
 * STEP 1: Connect to MongoDB
 */
connectDB();

/**
 * STEP 2: Middleware
 */
// Parse JSON bodies
app.use(express.json());

/**
 * STEP 3: Routes
 */
// Todo API routes
app.use('/api/todos', todoRoutes);

// Welcome route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to Todo API',
    version: '1.0.0',
    endpoints: {
      'POST /api/todos': 'Create a new todo',
      'GET /api/todos': 'Get all todos (with pagination)',
      'PUT /api/todos/:id': 'Update a todo',
      'DELETE /api/todos/:id': 'Delete a todo'
    }
  });
});

/**
 * STEP 4: Error Handling
 */
// Error handler middleware (must be last)
app.use(errorHandler);

/**
 * STEP 5: Start Server
 */
app.listen(PORT, () => {
  console.log(`\n✓ Server running at http://localhost:${PORT}`);
  console.log(`✓ API ready for requests\n`);
});

module.exports = app;
