require('dotenv').config();
const mongoose = require('mongoose');

// Import all models
const User = require('./models/User');
const Court = require('./models/Court');
const Equipment = require('./models/Equipment');
const Coach = require('./models/Coach');
const PricingRule = require('./models/PricingRule');
const Booking = require('./models/Booking');

console.log('Testing models...');

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    console.log('✅ All models loaded successfully!');
    console.log('\nModels available:');
    console.log('- User');
    console.log('- Court');
    console.log('- Equipment');
    console.log('- Coach');
    console.log('- PricingRule');
    console.log('- Booking');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Error:', error.message);
    process.exit(1);
  });