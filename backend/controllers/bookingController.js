const Booking = require('../models/Booking');
const { checkAllAvailability } = require('../utils/availabilityChecker');
const { calculatePrice } = require('../utils/priceCalculator');
const mongoose = require('mongoose');

/**
 * @desc    Create new booking
 * @route   POST /api/bookings
 * @access  Private
 */
exports.createBooking = async (req, res) => {
  // Start MongoDB transaction (ensures atomicity)
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { courtId, coachId, equipmentList, date, startTime, endTime } = req.body;
    const userId = req.user.id;

    // STEP 1: Check if all resources are available
    const availability = await checkAllAvailability(
      courtId,
      coachId,
      equipmentList,
      date,
      startTime,
      endTime
    );

    if (!availability.available) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: 'One or more resources are not available',
        details: availability.details
      });
    }

    // STEP 2: Calculate price
    const pricing = await calculatePrice(
      courtId,
      coachId,
      equipmentList,
      date,
      startTime
    );

    // STEP 3: Create booking
    const booking = await Booking.create([{
      user: userId,
      court: courtId,
      coach: coachId || null,
      equipment: equipmentList || [],
      date,
      startTime,
      endTime,
      pricing,
      status: 'confirmed'
    }], { session });

    // Commit transaction
    await session.commitTransaction();

    // Populate references for response
    await booking[0].populate('user court coach equipment.equipmentId');

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking: booking[0]
    });
  } catch (error) {
    // Rollback transaction on error
    await session.abortTransaction();
    console.error('Booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create booking',
      error: error.message
    });
  } finally {
    session.endSession();
  }
};

/**
 * @desc    Get available slots for a court on a specific date
 * @route   GET /api/bookings/available-slots?courtId=xxx&date=2024-12-10
 * @access  Public
 */
exports.getAvailableSlots = async (req, res) => {
  try {
    const { courtId, date } = req.query;

    if (!courtId || !date) {
      return res.status(400).json({
        success: false,
        message: 'courtId and date are required'
      });
    }

    // Generate hourly time slots from 9 AM to 9 PM
    const slots = [];
    for (let hour = 9; hour <= 20; hour++) {
      const startTime = `${hour.toString().padStart(2, '0')}:00`;
      const endTime = `${(hour + 1).toString().padStart(2, '0')}:00`;

      // Check if this slot is available
      const availability = await checkAllAvailability(
        courtId,
        null, // No coach check for general availability
        [],   // No equipment check for general availability
        date,
        startTime,
        endTime
      );

      slots.push({
        startTime,
        endTime,
        available: availability.available
      });
    }

    res.json({
      success: true,
      slots
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

/**
 * @desc    Get current user's bookings
 * @route   GET /api/bookings/my-bookings
 * @access  Private
 */
exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('court coach equipment.equipmentId')
      .sort({ date: -1, startTime: -1 });

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

/**
 * @desc    Get price preview (before booking)
 * @route   POST /api/bookings/price-preview
 * @access  Public
 */
exports.getPricePreview = async (req, res) => {
  try {
    const { courtId, coachId, equipmentList, date, startTime } = req.body;

    const pricing = await calculatePrice(
      courtId,
      coachId,
      equipmentList,
      date,
      startTime
    );

    res.json({
      success: true,
      pricing
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

/**
 * @desc    Cancel booking
 * @route   PUT /api/bookings/:bookingId/cancel
 * @access  Private
 */
exports.cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const booking = await Booking.findOne({
      _id: bookingId,
      user: req.user.id
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Booking is already cancelled'
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({
      success: true,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};