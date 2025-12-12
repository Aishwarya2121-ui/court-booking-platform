const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide equipment name'],
    trim: true,
    unique: true
  },
  
  totalQuantity: {
    type: Number,
    required: [true, 'Please provide total quantity'],
    min: [1, 'Quantity must be at least 1']
  },
  
  pricePerUnit: {
    type: Number,
    required: [true, 'Please provide price per unit'],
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

module.exports = mongoose.model('Equipment', equipmentSchema);