const mongoose = require('mongoose');

// Define the schema
const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  }
}, {
  timestamps: true  // Adds createdAt and updatedAt
});

// Export the model
module.exports = mongoose.model('Contact', contactSchema);
