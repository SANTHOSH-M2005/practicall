const mongoose = require('mongoose');

// Define the blog schema
const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to User model
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update 'updatedAt' before saving
blogSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

// Export model
module.exports = mongoose.model('Blog', blogSchema);
