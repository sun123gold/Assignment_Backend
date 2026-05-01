/**
 * Todo Routes
 * Defines all API endpoints for todos
 */

const express = require('express');
const router = express.Router();
const {
  createTodo,
  getAllTodos,
  updateTodo,
  deleteTodo
} = require('../controllers/todoController');

/**
 * Routes:
 * POST   /api/todos          - Create a new todo
 * GET    /api/todos          - Get all todos with pagination
 * PUT    /api/todos/:id      - Update a todo
 * DELETE /api/todos/:id      - Delete a todo
 */

router.post('/', createTodo);
router.get('/', getAllTodos);
router.put('/:id', updateTodo);
router.delete('/:id', deleteTodo);

module.exports = router;
