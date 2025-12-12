require('dotenv').config();
const mongoose = require('mongoose');
const Court = require('./models/Court');
const Equipment = require('./models/Equipment');
const Coach = require('./models/Coach');

async function showIds() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const courts = await Court.find();
    const equipment = await Equipment.find();
    const coaches = await Coach.find();

    const indoorCourt = courts.find(c => c.name === 'Indoor Court 1');
    const racket = equipment.find(e => e.name === 'Racket');
    const coach = coaches[0];

    console.log('\n📋 IDs FOR TESTING:\n');
    console.log('Copy these exact values:\n');
    console.log(`Indoor Court 1 ID: ${indoorCourt._id}`);
    console.log(`Racket ID: ${racket._id}`);
    console.log(`Coach ID: ${coach._id}`);
    
    console.log('\n📝 Complete JSON for Price Preview:\n');
    console.log(JSON.stringify({
      courtId: indoorCourt._id.toString(),
      coachId: null,
      equipmentList: [
        {
          equipmentId: racket._id.toString(),
          quantity: 1
        }
      ],
      date: "2024-12-14",
      startTime: "18:00"
    }, null, 2));

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

showIds();