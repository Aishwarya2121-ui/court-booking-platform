require('dotenv').config();
const mongoose = require('mongoose');

console.log('Testing MongoDB connection...');
console.log('Connecting to:', process.env.MONGODB_URI ? 'MongoDB Atlas' : 'NOT CONFIGURED');

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully!');
    console.log('🎉 Your project is ready!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Connection failed:', error.message);
    console.error('\nTroubleshooting:');
    console.error('1. Check if MONGODB_URI is set in .env file');
    console.error('2. Make sure you replaced <password> with your actual password');
    console.error('3. Check if your IP is whitelisted in MongoDB Atlas');
    process.exit(1);
  });