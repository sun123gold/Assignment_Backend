/**
 * Todo Model
 * Defines the schema for Todo documents in MongoDB
 */

const mongoose = require('mongoose');

// Define the Todo schema
const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    completed: {
      type: Boolean,
      default: false
    }
  },
  {
    // Add createdAt and updatedAt fields automatically
    timestamps: true
  }
);

// Create and export the Todo model
module.exports = mongoose.model('Todo', todoSchema);
