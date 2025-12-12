const Booking = require('../models/Booking');
const Equipment = require('../models/Equipment');
const Coach = require('../models/Coach');

/**
 * Check if a court is available for the given time slot
 * @param {String} courtId - Court ID
 * @param {Date} date - Booking date
 * @param {String} startTime - Start time (e.g., "18:00")
 * @param {String} endTime - End time (e.g., "19:00")
 * @returns {Boolean} - true if available, false if booked
 */
async function checkCourtAvailability(courtId, date, startTime, endTime) {
  // Find any existing booking that overlaps with requested time
  const existingBooking = await Booking.findOne({
    court: courtId,
    date: date,
    status: { $ne: 'cancelled' }, // Ignore cancelled bookings
    $or: [
      // Case 1: New booking starts during existing booking
      {
        startTime: { $lte: startTime },
        endTime: { $gt: startTime }
      },
      // Case 2: New booking ends during existing booking
      {
        startTime: { $lt: endTime },
        endTime: { $gte: endTime }
      },
      // Case 3: New booking completely wraps existing booking
      {
        startTime: { $gte: startTime },
        endTime: { $lte: endTime }
      }
    ]
  });

  // If we found a booking, court is NOT available
  return !existingBooking;
}

/**
 * Check if a coach is available
 */
async function checkCoachAvailability(coachId, date, startTime, endTime) {
  // If no coach selected, always available
  if (!coachId) return true;

  // Check if coach is active
  const coach = await Coach.findById(coachId);
  if (!coach || !coach.isActive) return false;

  // Check for conflicting bookings
  const existingBooking = await Booking.findOne({
    coach: coachId,
    date: date,
    status: { $ne: 'cancelled' },
    $or: [
      {
        startTime: { $lte: startTime },
        endTime: { $gt: startTime }
      },
      {
        startTime: { $lt: endTime },
        endTime: { $gte: endTime }
      },
      {
        startTime: { $gte: startTime },
        endTime: { $lte: endTime }
      }
    ]
  });

  return !existingBooking;
}

/**
 * Check if equipment is available in sufficient quantity
 */
async function checkEquipmentAvailability(equipmentList, date, startTime, endTime) {
  // If no equipment requested, always available
  if (!equipmentList || equipmentList.length === 0) return true;

  // Check each equipment item
  for (const item of equipmentList) {
    const equipment = await Equipment.findById(item.equipmentId);
    
    // Check if equipment exists and is active
    if (!equipment || !equipment.isActive) return false;

    // Find all overlapping bookings for this equipment
    const overlappingBookings = await Booking.find({
      date: date,
      status: { $ne: 'cancelled' },
      'equipment.equipmentId': item.equipmentId,
      $or: [
        {
          startTime: { $lte: startTime },
          endTime: { $gt: startTime }
        },
        {
          startTime: { $lt: endTime },
          endTime: { $gte: endTime }
        },
        {
          startTime: { $gte: startTime },
          endTime: { $lte: endTime }
        }
      ]
    });

    // Calculate total booked quantity
    const bookedQuantity = overlappingBookings.reduce((sum, booking) => {
      const equipmentBooking = booking.equipment.find(
        e => e.equipmentId.toString() === item.equipmentId.toString()
      );
      return sum + (equipmentBooking ? equipmentBooking.quantity : 0);
    }, 0);

    // Check if enough equipment is available
    const availableQuantity = equipment.totalQuantity - bookedQuantity;
    if (availableQuantity < item.quantity) {
      return false;
    }
  }

  return true;
}

/**
 * Master function - checks ALL resources at once
 */
async function checkAllAvailability(courtId, coachId, equipmentList, date, startTime, endTime) {
  const courtAvailable = await checkCourtAvailability(courtId, date, startTime, endTime);
  const coachAvailable = await checkCoachAvailability(coachId, date, startTime, endTime);
  const equipmentAvailable = await checkEquipmentAvailability(equipmentList, date, startTime, endTime);

  return {
    available: courtAvailable && coachAvailable && equipmentAvailable,
    details: {
      court: courtAvailable,
      coach: coachAvailable,
      equipment: equipmentAvailable
    }
  };
}

module.exports = {
  checkCourtAvailability,
  checkCoachAvailability,
  checkEquipmentAvailability,
  checkAllAvailability
};