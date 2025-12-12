require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');

// Import models
const User = require('../models/User');
const Court = require('../models/Court');
const Equipment = require('../models/Equipment');
const Coach = require('../models/Coach');
const PricingRule = require('../models/PricingRule');

const seedData = async () => {
  try {
    console.log('🌱 Starting database seeding...\n');

    // Connect to database
    await connectDB();

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Court.deleteMany({});
    await Equipment.deleteMany({});
    await Coach.deleteMany({});
    await PricingRule.deleteMany({});
    console.log('✅ Existing data cleared\n');

    // ==================== CREATE USERS ====================
    console.log('👥 Creating users...');
    
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@courtbooking.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('✅ Admin user created');

    const testUser = await User.create({
      name: 'John Doe',
      email: 'user@test.com',
      password: 'user123',
      role: 'user'
    });
    console.log('✅ Test user created\n');

    // ==================== CREATE COURTS ====================
    console.log('🏸 Creating courts...');
    
    const courts = await Court.insertMany([
      {
        name: 'Indoor Court 1',
        type: 'indoor',
        basePrice: 50,
        isActive: true
      },
      {
        name: 'Indoor Court 2',
        type: 'indoor',
        basePrice: 50,
        isActive: true
      },
      {
        name: 'Outdoor Court 1',
        type: 'outdoor',
        basePrice: 30,
        isActive: true
      },
      {
        name: 'Outdoor Court 2',
        type: 'outdoor',
        basePrice: 30,
        isActive: true
      }
    ]);
    console.log(`✅ ${courts.length} courts created\n`);

    // ==================== CREATE EQUIPMENT ====================
    console.log('🎾 Creating equipment...');
    
    const equipment = await Equipment.insertMany([
      {
        name: 'Racket',
        totalQuantity: 20,
        pricePerUnit: 5,
        isActive: true
      },
      {
        name: 'Shoes',
        totalQuantity: 15,
        pricePerUnit: 3,
        isActive: true
      }
    ]);
    console.log(`✅ ${equipment.length} equipment types created\n`);

    // ==================== CREATE COACHES ====================
    console.log('👨‍🏫 Creating coaches...');
    
    const coaches = await Coach.insertMany([
      {
        name: 'John Smith',
        specialization: 'Advanced Training',
        hourlyRate: 30,
        availability: [
          { dayOfWeek: 1, startTime: '09:00', endTime: '17:00' }, // Monday
          { dayOfWeek: 2, startTime: '09:00', endTime: '17:00' }, // Tuesday
          { dayOfWeek: 3, startTime: '09:00', endTime: '17:00' }, // Wednesday
          { dayOfWeek: 4, startTime: '09:00', endTime: '17:00' }, // Thursday
          { dayOfWeek: 5, startTime: '09:00', endTime: '17:00' }  // Friday
        ],
        isActive: true
      },
      {
        name: 'Sarah Johnson',
        specialization: 'Beginner Friendly',
        hourlyRate: 25,
        availability: [
          { dayOfWeek: 0, startTime: '10:00', endTime: '18:00' }, // Sunday
          { dayOfWeek: 6, startTime: '10:00', endTime: '18:00' }  // Saturday
        ],
        isActive: true
      },
      {
        name: 'Mike Chen',
        specialization: 'Professional Training',
        hourlyRate: 40,
        availability: [
          { dayOfWeek: 1, startTime: '14:00', endTime: '20:00' }, // Monday
          { dayOfWeek: 3, startTime: '14:00', endTime: '20:00' }, // Wednesday
          { dayOfWeek: 5, startTime: '14:00', endTime: '20:00' }  // Friday
        ],
        isActive: true
      }
    ]);
    console.log(`✅ ${coaches.length} coaches created\n`);

    // ==================== CREATE PRICING RULES ====================
    console.log('💰 Creating pricing rules...');
    
    const pricingRules = await PricingRule.insertMany([
      {
        name: 'Peak Hour Premium',
        ruleType: 'peak_hour',
        conditions: {
          startHour: 18,
          endHour: 21
        },
        modifier: {
          type: 'multiplier',
          value: 1.5
        },
        priority: 10,
        isActive: true
      },
      {
        name: 'Weekend Surcharge',
        ruleType: 'weekend',
        conditions: {
          daysOfWeek: [0, 6] // Sunday and Saturday
        },
        modifier: {
          type: 'fixed',
          value: 10
        },
        priority: 5,
        isActive: true
      },
      {
        name: 'Indoor Court Premium',
        ruleType: 'court_type',
        conditions: {
          courtType: 'indoor'
        },
        modifier: {
          type: 'fixed',
          value: 15
        },
        priority: 3,
        isActive: true
      }
    ]);
    console.log(`✅ ${pricingRules.length} pricing rules created\n`);

    // ==================== SUMMARY ====================
    console.log('📊 SEED DATA SUMMARY:');
    console.log('='.repeat(50));
    console.log(`✅ Users: ${await User.countDocuments()}`);
    console.log(`✅ Courts: ${await Court.countDocuments()}`);
    console.log(`✅ Equipment: ${await Equipment.countDocuments()}`);
    console.log(`✅ Coaches: ${await Coach.countDocuments()}`);
    console.log(`✅ Pricing Rules: ${await PricingRule.countDocuments()}`);
    console.log('='.repeat(50));

    console.log('\n🎉 Database seeding completed successfully!\n');

    console.log('📧 TEST LOGIN CREDENTIALS:');
    console.log('='.repeat(50));
    console.log('ADMIN:');
    console.log('  Email: admin@courtbooking.com');
    console.log('  Password: admin123');
    console.log('\nUSER:');
    console.log('  Email: user@test.com');
    console.log('  Password: user123');
    console.log('='.repeat(50));

    console.log('\n✨ You can now test your API!\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

// Run the seed function
seedData();