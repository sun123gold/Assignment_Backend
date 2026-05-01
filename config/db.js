/**
 * Database Configuration
 * Connects to MongoDB using Mongoose
 */

const mongoose = require('mongoose');

// MongoDB connection string
// In production, use environment variables
const mongoURI = 'mongodb://localhost:27017/todo-api';

/**
 * Connect to MongoDB
 */
const connectDB = async () => {
  try {
    // Establish connection to MongoDB
    await mongoose.connect(mongoURI);
    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error.message);
    // Exit process if connection fails
    process.exit(1);
  }
};

module.exports = connectDB;
