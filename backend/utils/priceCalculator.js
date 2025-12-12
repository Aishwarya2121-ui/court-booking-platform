const PricingRule = require('../models/PricingRule');
const Court = require('../models/Court');
const Equipment = require('../models/Equipment');
const Coach = require('../models/Coach');

/**
 * Calculate total price for a booking
 * @param {String} courtId - Court ID
 * @param {String} coachId - Coach ID (optional)
 * @param {Array} equipmentList - Array of {equipmentId, quantity}
 * @param {Date} date - Booking date
 * @param {String} startTime - Start time (e.g., "18:00")
 * @returns {Object} - Price breakdown
 */
async function calculatePrice(courtId, coachId, equipmentList, date, startTime) {
  let breakdown = {
    basePrice: 0,
    appliedRules: [],
    equipmentCost: 0,
    coachCost: 0,
    totalPrice: 0
  };

  // STEP 1: Get base price from court
  const court = await Court.findById(courtId);
  if (!court) throw new Error('Court not found');
  
  breakdown.basePrice = court.basePrice;
  let currentPrice = court.basePrice;

  // STEP 2: Fetch all active pricing rules
  const activeRules = await PricingRule.find({ isActive: true })
    .sort({ priority: -1 }); // Higher priority first

  // Parse date and time info
  const bookingDate = new Date(date);
  const hour = parseInt(startTime.split(':')[0]);
  const dayOfWeek = bookingDate.getDay(); // 0=Sunday, 6=Saturday

  // STEP 3: Apply each pricing rule
  for (const rule of activeRules) {
    let ruleApplies = false;

    // Check if this rule applies based on its type
    switch (rule.ruleType) {
      case 'peak_hour':
        // Check if booking hour falls in peak hours
        if (hour >= rule.conditions.startHour && hour < rule.conditions.endHour) {
          ruleApplies = true;
        }
        break;

      case 'weekend':
        // Check if booking is on weekend
        if (rule.conditions.daysOfWeek && rule.conditions.daysOfWeek.includes(dayOfWeek)) {
          ruleApplies = true;
        }
        break;

      case 'court_type':
        // Check if court type matches rule
        if (court.type === rule.conditions.courtType) {
          ruleApplies = true;
        }
        break;

      case 'holiday':
        // Check if booking date is a holiday
        const dateStr = bookingDate.toISOString().split('T')[0];
        if (rule.conditions.specificDates) {
          const hasHoliday = rule.conditions.specificDates.some(
            d => new Date(d).toISOString().split('T')[0] === dateStr
          );
          if (hasHoliday) {
            ruleApplies = true;
          }
        }
        break;
    }

    // If rule applies, calculate additional cost
    if (ruleApplies) {
      let additionalCost = 0;

      if (rule.modifier.type === 'multiplier') {
        // Multiply current price
        additionalCost = currentPrice * (rule.modifier.value - 1);
        currentPrice = currentPrice * rule.modifier.value;
      } else if (rule.modifier.type === 'fixed') {
        // Add fixed amount
        additionalCost = rule.modifier.value;
        currentPrice += rule.modifier.value;
      }

      // Record which rule was applied and how much it added
      breakdown.appliedRules.push({
        ruleName: rule.name,
        amount: parseFloat(additionalCost.toFixed(2))
      });
    }
  }

  // STEP 4: Add equipment costs
  if (equipmentList && equipmentList.length > 0) {
    for (const item of equipmentList) {
      const equipment = await Equipment.findById(item.equipmentId);
      if (equipment) {
        breakdown.equipmentCost += equipment.pricePerUnit * item.quantity;
      }
    }
  }

  // STEP 5: Add coach cost
  if (coachId) {
    const coach = await Coach.findById(coachId);
    if (coach) {
      breakdown.coachCost = coach.hourlyRate;
    }
  }

  // STEP 6: Calculate total
  breakdown.totalPrice = parseFloat(
    (currentPrice + breakdown.equipmentCost + breakdown.coachCost).toFixed(2)
  );

  return breakdown;
}

module.exports = { calculatePrice };