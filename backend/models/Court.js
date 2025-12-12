const mongoose = require('mongoose');

const courtSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a court name'],
    trim: true,
    unique: true
  },
  
  type: {
    type: String,
    enum: ['indoor', 'outdoor'],
    required: [true, 'Please specify court type']
  },
  
  basePrice: {
    type: Number,
    required: [true, 'Please provide base price'],
    min: [0, 'Price cannot be negative']
  },
  
  isActive: {
    type: Boolean,
    default: true
  },
  
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Court', courtSchema);