/**
 * Todo Controller
 * Contains all business logic for Todo operations
 */

const Todo = require('../models/Todo');

/**
 * CREATE - Add a new todo
 * POST /api/todos
 */
const createTodo = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    // Validate required fields
    if (!title) {
      return res.status(400).json({
        success: false,
        error: 'Title is required'
      });
    }

    // Create new todo
    const todo = new Todo({
      title,
      description: description || ''
    });

    // Save to database
    await todo.save();

    // Send success response with 201 (Created) status
    res.status(201).json({
      success: true,
      message: 'Todo created successfully',
      data: todo
    });
  } catch (error) {
    // Pass error to error handler middleware
    next(error);
  }
};

/**
 * READ - Get all todos with pagination
 * GET /api/todos?page=1&limit=10
 */
const getAllTodos = async (req, res, next) => {
  try {
    // Get page and limit from query parameters, with defaults
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    // Calculate skip (how many documents to skip)
    const skip = (page - 1) * limit;

    // Get total count of todos
    const total = await Todo.countDocuments();

    // Fetch todos with pagination
    const todos = await Todo.find()
      .sort({ createdAt: -1 }) // Sort by newest first
      .skip(skip)
      .limit(limit);

    // Send success response with 200 (OK) status
    res.status(200).json({
      success: true,
      message: 'Todos retrieved successfully',
      data: todos,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: limit
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * UPDATE - Update a todo by ID
 * PUT /api/todos/:id
 */
const updateTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, completed } = req.body;

    // Check if todo exists
    const todo = await Todo.findById(id);
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }

    // Update fields if provided
    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (completed !== undefined) todo.completed = completed;

    // Save updated todo
    await todo.save();

    // Send success response with 200 (OK) status
    res.status(200).json({
      success: true,
      message: 'Todo updated successfully',
      data: todo
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE - Delete a todo by ID
 * DELETE /api/todos/:id
 */
const deleteTodo = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find and delete the todo
    const todo = await Todo.findByIdAndDelete(id);

    // Check if todo was found
    if (!todo) {
      return res.status(404).json({
        success: false,
        error: 'Todo not found'
      });
    }

    // Send success response with 200 (OK) status
    res.status(200).json({
      success: true,
      message: 'Todo deleted successfully',
      data: todo
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTodo,
  getAllTodos,
  updateTodo,
  deleteTodo
};
