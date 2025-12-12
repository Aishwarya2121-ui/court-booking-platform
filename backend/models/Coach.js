const mongoose = require('mongoose');

const coachSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide coach name'],
    trim: true
  },
  
  specialization: {
    type: String,
    trim: true,
    default: 'General Training'
  },
  
  hourlyRate: {
    type: Number,
    required: [true, 'Please provide hourly rate'],
    min: [0, 'Rate cannot be negative']
  },
  
  availability: [{
    dayOfWeek: {
      type: Number,
      required: true,
      min: 0,  // Sunday = 0
      max: 6   // Saturday = 6
    },
    startTime: {
      type: String,
      required: true,
      match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format']
    },
    endTime: {
      type: String,
      required: true,
      match: [/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format']
    }
  }],
  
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

module.exports = mongoose.model('Coach', coachSchema);