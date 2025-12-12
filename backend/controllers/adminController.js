const Court = require('../models/Court');
const Coach = require('../models/Coach');
const Equipment = require('../models/Equipment');
const PricingRule = require('../models/PricingRule');

// ==================== COURT MANAGEMENT ====================

/**
 * @desc    Get all courts
 * @route   GET /api/admin/courts
 * @access  Public
 */
exports.getAllCourts = async (req, res) => {
  try {
    const courts = await Court.find({ isActive: true });
    
    res.json({
      success: true,
      count: courts.length,
      courts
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
 * @desc    Create new court
 * @route   POST /api/admin/courts
 * @access  Private/Admin
 */
exports.createCourt = async (req, res) => {
  try {
    const { name, type, basePrice } = req.body;

    const court = await Court.create({
      name,
      type,
      basePrice,
      isActive: true
    });

    res.status(201).json({
      success: true,
      message: 'Court created successfully',
      court
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create court',
      error: error.message
    });
  }
};

/**
 * @desc    Update court
 * @route   PUT /api/admin/courts/:id
 * @access  Private/Admin
 */
exports.updateCourt = async (req, res) => {
  try {
    const court = await Court.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!court) {
      return res.status(404).json({
        success: false,
        message: 'Court not found'
      });
    }

    res.json({
      success: true,
      message: 'Court updated successfully',
      court
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update court',
      error: error.message
    });
  }
};

/**
 * @desc    Delete/Deactivate court
 * @route   DELETE /api/admin/courts/:id
 * @access  Private/Admin
 */
exports.deleteCourt = async (req, res) => {
  try {
    const court = await Court.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!court) {
      return res.status(404).json({
        success: false,
        message: 'Court not found'
      });
    }

    res.json({
      success: true,
      message: 'Court deactivated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete court',
      error: error.message
    });
  }
};

// ==================== COACH MANAGEMENT ====================

/**
 * @desc    Get all coaches
 * @route   GET /api/admin/coaches
 * @access  Public
 */
exports.getAllCoaches = async (req, res) => {
  try {
    const coaches = await Coach.find({ isActive: true });
    
    res.json({
      success: true,
      count: coaches.length,
      coaches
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
 * @desc    Create new coach
 * @route   POST /api/admin/coaches
 * @access  Private/Admin
 */
exports.createCoach = async (req, res) => {
  try {
    const { name, specialization, hourlyRate, availability } = req.body;

    const coach = await Coach.create({
      name,
      specialization,
      hourlyRate,
      availability: availability || [],
      isActive: true
    });

    res.status(201).json({
      success: true,
      message: 'Coach created successfully',
      coach
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create coach',
      error: error.message
    });
  }
};

/**
 * @desc    Update coach
 * @route   PUT /api/admin/coaches/:id
 * @access  Private/Admin
 */
exports.updateCoach = async (req, res) => {
  try {
    const coach = await Coach.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!coach) {
      return res.status(404).json({
        success: false,
        message: 'Coach not found'
      });
    }

    res.json({
      success: true,
      message: 'Coach updated successfully',
      coach
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update coach',
      error: error.message
    });
  }
};

/**
 * @desc    Delete/Deactivate coach
 * @route   DELETE /api/admin/coaches/:id
 * @access  Private/Admin
 */
exports.deleteCoach = async (req, res) => {
  try {
    const coach = await Coach.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!coach) {
      return res.status(404).json({
        success: false,
        message: 'Coach not found'
      });
    }

    res.json({
      success: true,
      message: 'Coach deactivated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete coach',
      error: error.message
    });
  }
};

// ==================== EQUIPMENT MANAGEMENT ====================

/**
 * @desc    Get all equipment
 * @route   GET /api/admin/equipment
 * @access  Public
 */
exports.getAllEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.find({ isActive: true });
    
    res.json({
      success: true,
      count: equipment.length,
      equipment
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
 * @desc    Create new equipment
 * @route   POST /api/admin/equipment
 * @access  Private/Admin
 */
exports.createEquipment = async (req, res) => {
  try {
    const { name, totalQuantity, pricePerUnit } = req.body;

    const equipment = await Equipment.create({
      name,
      totalQuantity,
      pricePerUnit,
      isActive: true
    });

    res.status(201).json({
      success: true,
      message: 'Equipment created successfully',
      equipment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create equipment',
      error: error.message
    });
  }
};

/**
 * @desc    Update equipment
 * @route   PUT /api/admin/equipment/:id
 * @access  Private/Admin
 */
exports.updateEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!equipment) {
      return res.status(404).json({
        success: false,
        message: 'Equipment not found'
      });
    }

    res.json({
      success: true,
      message: 'Equipment updated successfully',
      equipment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update equipment',
      error: error.message
    });
  }
};

/**
 * @desc    Delete/Deactivate equipment
 * @route   DELETE /api/admin/equipment/:id
 * @access  Private/Admin
 */
exports.deleteEquipment = async (req, res) => {
  try {
    const equipment = await Equipment.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!equipment) {
      return res.status(404).json({
        success: false,
        message: 'Equipment not found'
      });
    }

    res.json({
      success: true,
      message: 'Equipment deactivated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete equipment',
      error: error.message
    });
  }
};

// ==================== PRICING RULE MANAGEMENT ====================

/**
 * @desc    Get all pricing rules
 * @route   GET /api/admin/pricing-rules
 * @access  Public
 */
exports.getAllPricingRules = async (req, res) => {
  try {
    const rules = await PricingRule.find().sort({ priority: -1 });
    
    res.json({
      success: true,
      count: rules.length,
      rules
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
 * @desc    Create new pricing rule
 * @route   POST /api/admin/pricing-rules
 * @access  Private/Admin
 */
exports.createPricingRule = async (req, res) => {
  try {
    const { name, ruleType, conditions, modifier, priority } = req.body;

    const rule = await PricingRule.create({
      name,
      ruleType,
      conditions,
      modifier,
      priority: priority || 0,
      isActive: true
    });

    res.status(201).json({
      success: true,
      message: 'Pricing rule created successfully',
      rule
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create pricing rule',
      error: error.message
    });
  }
};

/**
 * @desc    Update pricing rule
 * @route   PUT /api/admin/pricing-rules/:id
 * @access  Private/Admin
 */
exports.updatePricingRule = async (req, res) => {
  try {
    const rule = await PricingRule.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!rule) {
      return res.status(404).json({
        success: false,
        message: 'Pricing rule not found'
      });
    }

    res.json({
      success: true,
      message: 'Pricing rule updated successfully',
      rule
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update pricing rule',
      error: error.message
    });
  }
};

/**
 * @desc    Delete/Deactivate pricing rule
 * @route   DELETE /api/admin/pricing-rules/:id
 * @access  Private/Admin
 */
exports.deletePricingRule = async (req, res) => {
  try {
    const rule = await PricingRule.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!rule) {
      return res.status(404).json({
        success: false,
        message: 'Pricing rule not found'
      });
    }

    res.json({
      success: true,
      message: 'Pricing rule deactivated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete pricing rule',
      error: error.message
    });
  }
};