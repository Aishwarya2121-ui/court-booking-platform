const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const {
  // Court controllers
  getAllCourts,
  createCourt,
  updateCourt,
  deleteCourt,
  
  // Coach controllers
  getAllCoaches,
  createCoach,
  updateCoach,
  deleteCoach,
  
  // Equipment controllers
  getAllEquipment,
  createEquipment,
  updateEquipment,
  deleteEquipment,
  
  // Pricing Rule controllers
  getAllPricingRules,
  createPricingRule,
  updatePricingRule,
  deletePricingRule
} = require('../controllers/adminController');

// ==================== COURT ROUTES ====================
router.get('/courts', getAllCourts);
router.post('/courts', protect, admin, createCourt);
router.put('/courts/:id', protect, admin, updateCourt);
router.delete('/courts/:id', protect, admin, deleteCourt);

// ==================== COACH ROUTES ====================
router.get('/coaches', getAllCoaches);
router.post('/coaches', protect, admin, createCoach);
router.put('/coaches/:id', protect, admin, updateCoach);
router.delete('/coaches/:id', protect, admin, deleteCoach);

// ==================== EQUIPMENT ROUTES ====================
router.get('/equipment', getAllEquipment);
router.post('/equipment', protect, admin, createEquipment);
router.put('/equipment/:id', protect, admin, updateEquipment);
router.delete('/equipment/:id', protect, admin, deleteEquipment);

// ==================== PRICING RULE ROUTES ====================
router.get('/pricing-rules', getAllPricingRules);
router.post('/pricing-rules', protect, admin, createPricingRule);
router.put('/pricing-rules/:id', protect, admin, updatePricingRule);
router.delete('/pricing-rules/:id', protect, admin, deletePricingRule);

module.exports = router;