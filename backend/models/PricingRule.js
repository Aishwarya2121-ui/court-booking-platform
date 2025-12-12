const mongoose = require('mongoose');

const pricingRuleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide rule name'],
    trim: true,
    unique: true
  },
  
  ruleType: {
    type: String,
    enum: ['peak_hour', 'weekend', 'court_type', 'holiday'],
    required: [true, 'Please specify rule type']
  },
  
  // Flexible conditions based on rule type
  conditions: {
    // For peak_hour
    startHour: {
      type: Number,
      min: 0,
      max: 23
    },
    endHour: {
      type: Number,
      min: 0,
      max: 23
    },
    
    // For weekend
    daysOfWeek: [{
      type: Number,
      min: 0,
      max: 6
    }],
    
    // For court_type
    courtType: {
      type: String,
      enum: ['indoor', 'outdoor']
    },
    
    // For holiday
    specificDates: [{
      type: Date
    }]
  },
  
  modifier: {
    type: {
      type: String,
      enum: ['multiplier', 'fixed'],
      required: true
    },
    value: {
      type: Number,
      required: true,
      min: 0
    }
  },
  
  priority: {
    type: Number,
    default: 0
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

module.exports = mongoose.model('PricingRule', pricingRuleSchema);