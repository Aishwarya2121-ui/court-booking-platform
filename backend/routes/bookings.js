const express = require('express');
const router = express.Router();
const {
  createBooking,
  getAvailableSlots,
  getUserBookings,
  getPricePreview,
  cancelBooking
} = require('../controllers/bookingController');
const { protect } = require('../middleware/auth');

// Public routes
router.get('/available-slots', getAvailableSlots);
router.post('/price-preview', getPricePreview);

// Protected routes
router.post('/', protect, createBooking);
router.get('/my-bookings', protect, getUserBookings);
router.put('/:bookingId/cancel', protect, cancelBooking);

module.exports = router;