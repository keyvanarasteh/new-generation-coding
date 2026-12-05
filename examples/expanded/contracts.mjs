import { canBook } from '../booking/booking.mjs';

function nonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

function validScore(score) {
  return nonNegativeInteger(score) && score <= 100;
}

function requireInput(valid, code) {
  if (!valid) throw new TypeError(code);
}

function canBookGroup(freeSeats, requested, hasPermission) {
  requireInput(nonNegativeInteger(freeSeats) && Number.isInteger(requested) &&
    requested >= 1 && typeof hasPermission === 'boolean', 'INVALID_GROUP_BOOKING');
  return hasPermission && requested <= freeSeats;
}

function isMap(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export const contracts = {
  'fixture-booking-capacity'({ freeSeats }) {
    requireInput(nonNegativeInteger(freeSeats), 'INVALID_FREE_SEATS');
    return canBook(freeSeats);
  },

  'fixture-quiz-threshold'({ score }) {
    requireInput(validScore(score), 'INVALID_SCORE');
    return score >= 60;
  },

  'fixture-library-checkout'({ isAvailable, borrowedCount }) {
    requireInput(typeof isAvailable === 'boolean' && nonNegativeInteger(borrowedCount), 'INVALID_CHECKOUT_INPUT');
    return isAvailable && borrowedCount < 3;
  },

  'sequence-guard-contract'({ safetyBadge, availableStock, nextRequest }) {
    requireInput(typeof safetyBadge === 'boolean' && nonNegativeInteger(availableStock), 'INVALID_INPUT');
    const approved = safetyBadge && availableStock > 0;
    const remainingStock = approved ? availableStock - 1 : availableStock;
    const result = { approved, remainingStock, slipPrinted: approved };

    if (nextRequest) result.secondApproved = safetyBadge && remainingStock > 0;
    return result;
  },

  'threshold-and-not-contract'({ score, isFull }) {
    requireInput(validScore(score) && typeof isFull === 'boolean', 'INVALID_INPUT');
    return { passed: score >= 70, honors: score > 90, canEnter: !isFull };
  },

  'fixture-quiz-badge-tiers'({ score }) {
    requireInput(validScore(score), 'INVALID_SCORE');
    if (score >= 90) return 'Gold';
    if (score >= 75) return 'Silver';
    if (score >= 60) return 'Bronze';
    return 'Retake';
  },

  'fixture-lab-loan-eligibility'({ hasStudentId, overdueCount }) {
    requireInput(typeof hasStudentId === 'boolean' && nonNegativeInteger(overdueCount), 'INVALID_LOAN_INPUT');
    if (!hasStudentId) return 'Declined: Missing student ID';
    if (overdueCount > 0) return 'Declined: Return overdue items first';
    return 'Approved';
  },

  'fixture-loop-pass-counter'({ remaining, step }) {
    requireInput(nonNegativeInteger(remaining), 'ERR_NEGATIVE_REMAINING');
    if (remaining === 0) return 0;
    requireInput(Number.isInteger(step) && step > 0, 'ERR_INFINITE_LOOP_RISK');

    let passes = 0;
    while (remaining > 0) {
      remaining = Math.max(0, remaining - step);
      passes += 1;
    }
    return passes;
  },

  'fixture-early-exit-search'({ items, target }) {
    requireInput(Array.isArray(items) && typeof target === 'string' && target.length > 0, 'ERR_INVALID_SEARCH_INPUT');
    let passesUsed = 0;
    for (const [matchIndex, item] of items.entries()) {
      passesUsed += 1;
      if (item === target) return { found: true, matchIndex, passesUsed };
    }
    return { found: false, matchIndex: -1, passesUsed };
  },

  'fixture-quiz-scorer'({ key, answers }) {
    requireInput(Array.isArray(key) && Array.isArray(answers) && key.length === answers.length, 'INVALID_LENGTH');

    let score = 0;
    for (const [index, expected] of key.entries()) {
      if (answers[index] === expected) score += 1;
    }
    return score;
  },

  'fixture-booking-with-permission'({ freeSeats, hasPermission }) {
    requireInput(nonNegativeInteger(freeSeats) && typeof hasPermission === 'boolean', 'INVALID_BOOKING_INPUT');
    return canBook(freeSeats) && hasPermission;
  },

  'fixture-threshold-comparison'({ trainingHours }) {
    requireInput(nonNegativeInteger(trainingHours), 'INVALID_HOURS');
    return trainingHours >= 4;
  },

  'fixture-grade-tier-order'({ score }) {
    requireInput(validScore(score), 'INVALID_SCORE');
    if (score >= 85) return 'Distinction';
    if (score >= 60) return 'Pass';
    return 'Try again';
  },

  'fixture-list-filter-count'({ scores }) {
    requireInput(Array.isArray(scores) && scores.every(validScore), 'INVALID_SCORES_LIST');
    return scores.filter((score) => score >= 60).length;
  },

  'fixture-map-lookup-default'({ roomMap, roomId }) {
    requireInput(isMap(roomMap) && typeof roomId === 'string' && roomId.trim(), 'INVALID_ROOM_ID');
    return Object.hasOwn(roomMap, roomId) ? roomMap[roomId] : 'UNKNOWN_ROOM';
  },

  'fixture-list-count-cross-lang'({ seatCounts }) {
    requireInput(Array.isArray(seatCounts) && seatCounts.every(nonNegativeInteger), 'INVALID_SEAT_LIST');
    return seatCounts.filter(canBook).length;
  },

  'fixture-multi-lang-booking-port'({ freeSeats, requested, hasPermission }) {
    return canBookGroup(freeSeats, requested, hasPermission);
  },

  'fixture-capacity-bounds'({ groupSize }) {
    requireInput(nonNegativeInteger(groupSize), 'INVALID_GROUP_SIZE');
    return groupSize >= 1 && groupSize <= 12;
  },

  'fixture-empty-single-list'({ seatList }) {
    requireInput(Array.isArray(seatList) && seatList.every(nonNegativeInteger), 'INVALID_SEAT_LIST');
    if (!seatList.length) return 'NO_ROOMS';
    return seatList.reduce((maximum, seats) => Math.max(maximum, seats));
  },

  'fixture-extended-group-booking'({ freeSeats, requestedSeats, hasPermission }) {
    return canBookGroup(freeSeats, requestedSeats, hasPermission);
  },

  'fixture-lab-equipment-loan'({ stockMap, itemCode, hasSafetyClearance }) {
    requireInput(isMap(stockMap) && typeof itemCode === 'string' &&
      itemCode.trim() && typeof hasSafetyClearance === 'boolean', 'INVALID_LOAN_INPUT');
    const available = Object.hasOwn(stockMap, itemCode) ? stockMap[itemCode] : 0;
    requireInput(nonNegativeInteger(available), 'INVALID_LOAN_INPUT');
    return hasSafetyClearance && available > 0;
  },

  'fixture-waitlist-promoter'({ waitlist, openSeats }) {
    requireInput(Array.isArray(waitlist) && nonNegativeInteger(openSeats) &&
      waitlist.every((entry) => isMap(entry) && typeof entry.name === 'string' &&
        typeof entry.eligible === 'boolean'), 'INVALID_WAITLIST_INPUT');
    return waitlist.filter((entry) => entry.eligible).slice(0, openSeats).map((entry) => entry.name);
  },

  'fixture-attendance-eligibility'({ attended, totalSessions }) {
    requireInput(nonNegativeInteger(attended) && Number.isInteger(totalSessions) &&
      totalSessions >= 1 && attended <= totalSessions, 'INVALID_ATTENDANCE');
    if (attended * 100 >= 80 * totalSessions) return 'ELIGIBLE';
    if (attended * 100 >= 60 * totalSessions) return 'WARNING';
    return 'INELIGIBLE';
  },
};
