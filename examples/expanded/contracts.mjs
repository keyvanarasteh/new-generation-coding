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
};
