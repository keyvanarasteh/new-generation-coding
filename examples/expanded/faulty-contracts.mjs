// Intentionally faulty implementations used to check the strength of the shared cases.
const isStrictInt = Number.isInteger;

export const faultyContracts = {
  'fixture-booking-capacity': {
    'bug-gte-zero': (input) => {
      const s = input.freeSeats;
      if (!isStrictInt(s) || s < 0)
        return { error: "INVALID_FREE_SEATS" };
      return { value: s >= 0 };
    },
    'bug-no-invalid-guard': (input) => ({ value: Number(input.freeSeats) > 0 }),
    'bug-gt-one': (input) => {
      const s = input.freeSeats;
      if (!isStrictInt(s) || s < 0)
        return { error: "INVALID_FREE_SEATS" };
      return { value: s > 1 };
    },
  },
  'fixture-quiz-threshold': {
    'bug-strict-gt-60': (input) => {
      const score = input.score;
      if (!isStrictInt(score) || score < 0 || score > 100)
        return { error: "INVALID_SCORE" };
      return { value: score > 60 };
    },
    'bug-no-upper-cap': (input) => {
      const score = input.score;
      if (!isStrictInt(score) || score < 0)
        return { error: "INVALID_SCORE" };
      return { value: score >= 60 };
    },
  },
  'fixture-library-checkout': {
    'bug-lte-3': (input) => {
      const { isAvailable, borrowedCount } = input;
      if (typeof isAvailable !== "boolean" || !isStrictInt(borrowedCount) || borrowedCount < 0)
        return { error: "INVALID_CHECKOUT_INPUT" };
      return { value: isAvailable && borrowedCount <= 3 };
    },
  },
  'fixture-booking-with-permission': {
    'bug-forgot-perm': (input) => {
      const { freeSeats, hasPermission } = input;
      if (!isStrictInt(freeSeats) || freeSeats < 0 || typeof hasPermission !== "boolean")
        return { error: "INVALID_BOOKING_INPUT" };
      return { value: freeSeats > 0 };
    },
    'bug-used-or': (input) => {
      const { freeSeats, hasPermission } = input;
      if (!isStrictInt(freeSeats) || freeSeats < 0 || typeof hasPermission !== "boolean")
        return { error: "INVALID_BOOKING_INPUT" };
      return { value: freeSeats > 0 || hasPermission };
    },
  },
  'fixture-quiz-scorer': {
    'bug-includes-anywhere': (input) => {
      const { key, answers: ans } = input;
      if (!Array.isArray(key) || !Array.isArray(ans) || key.length !== ans.length)
        return { error: "INVALID_LENGTH" };
      let score = 0;
      for (let i = 0; i < ans.length; i += 1)
        if (key.includes(ans[i]))
          score += 1;
      return { value: score };
    },
    'bug-no-length-check': (input) => {
      const { key, answers: ans } = input;
      let score = 0;
      for (let i = 0; i < Math.min(key.length, ans.length); i += 1)
        if (key[i] === ans[i])
          score += 1;
      return { value: score };
    },
  },
  'fixture-threshold-comparison': {
    'bug-strict-gt-4': (input) => {
      const h = input.trainingHours;
      if (!isStrictInt(h) || h < 0)
        return { error: "INVALID_HOURS" };
      return { value: h > 4 };
    },
  },
  'fixture-grade-tier-order': {
    'bug-shadowed-tier': (input) => {
      const s = input.score;
      if (!isStrictInt(s) || s < 0 || s > 100)
        return { error: "INVALID_SCORE" };
      if (s >= 60)
        return { value: "Pass" };
      if (s >= 85)
        return { value: "Distinction" };
      return { value: "Try again" };
    },
  },
  'fixture-list-filter-count': {
    'bug-strict-gt-60-list': (input) => {
      const scores = input.scores;
      if (!Array.isArray(scores))
        return { error: "INVALID_SCORES_LIST" };
      let count = 0;
      for (const s of scores) {
        if (!isStrictInt(s) || s < 0 || s > 100)
          return { error: "INVALID_SCORES_LIST" };
        if (s > 60)
          count += 1;
      }
      return { value: count };
    },
  },
  'fixture-map-lookup-default': {
    'bug-falsy-or-zero': (input) => {
      const { roomMap, roomId } = input;
      if (!roomMap || typeof roomMap !== "object" || Array.isArray(roomMap) || typeof roomId !== "string" || roomId.trim() === "")
        return { error: "INVALID_ROOM_ID" };
      return { value: roomMap[roomId] || "UNKNOWN_ROOM" };
    },
  },
  'fixture-list-count-cross-lang': {
    'bug-sum-seats': (input) => {
      const counts = input.seatCounts;
      if (!Array.isArray(counts))
        return { error: "INVALID_SEAT_LIST" };
      let open = 0;
      for (const c of counts) {
        if (!isStrictInt(c) || c < 0)
          return { error: "INVALID_SEAT_LIST" };
        if (c > 0)
          open += c;
      }
      return { value: open };
    },
  },
  'fixture-multi-lang-booking-port': {
    'bug-strict-lt-fit': (input) => {
      const { freeSeats, requested, hasPermission } = input;
      if (!isStrictInt(freeSeats) || !isStrictInt(requested) || freeSeats < 0 || requested <= 0 || typeof hasPermission !== "boolean")
        return { error: "INVALID_GROUP_BOOKING" };
      return { value: hasPermission && requested < freeSeats };
    },
  },
  'fixture-capacity-bounds': {
    'bug-no-upper-12': (input) => {
      const n = input.groupSize;
      if (!isStrictInt(n) || n < 0)
        return { error: "INVALID_GROUP_SIZE" };
      return { value: n >= 1 };
    },
    'bug-strict-lt-12': (input) => {
      const n = input.groupSize;
      if (!isStrictInt(n) || n < 0)
        return { error: "INVALID_GROUP_SIZE" };
      return { value: n >= 1 && n < 12 };
    },
  },
  'fixture-empty-single-list': {
    'bug-skip-last': (input) => {
      const list = input.seatList;
      if (!Array.isArray(list))
        return { error: "INVALID_SEAT_LIST" };
      for (const n of list)
        if (!isStrictInt(n) || n < 0)
          return { error: "INVALID_SEAT_LIST" };
      if (list.length === 0)
        return { value: "NO_ROOMS" };
      let max = 0;
      for (let i = 0; i < list.length - 1; i += 1)
        if (list[i] > max)
          max = list[i];
      return { value: max };
    },
  },
  'fixture-extended-group-booking': {
    'bug-allow-zero-requested': (input) => {
      const { freeSeats, requestedSeats, hasPermission } = input;
      if (!isStrictInt(freeSeats) || !isStrictInt(requestedSeats) || freeSeats < 0 || typeof hasPermission !== "boolean")
        return { error: "INVALID_GROUP_BOOKING" };
      return { value: hasPermission && requestedSeats <= freeSeats };
    },
  },
  'fixture-lab-equipment-loan': {
    'bug-skip-clearance': (input) => {
      const stockMap = input.stockMap, { itemCode, hasSafetyClearance } = input;
      if (!stockMap || typeof stockMap !== "object" || typeof itemCode !== "string" || itemCode.trim() === "" || typeof hasSafetyClearance !== "boolean")
        return { error: "INVALID_LOAN_INPUT" };
      return { value: (Object.prototype.hasOwnProperty.call(stockMap, itemCode) ? stockMap[itemCode] : 0) > 0 };
    },
  },
  'fixture-waitlist-promoter': {
    'bug-slice-before-filter': (input) => {
      const { waitlist, openSeats } = input;
      if (!Array.isArray(waitlist) || !isStrictInt(openSeats) || openSeats < 0)
        return { error: "INVALID_WAITLIST_INPUT" };
      return { value: waitlist.slice(0, openSeats).filter((e) => e.eligible).map((e) => e.name) };
    },
  },
  'fixture-attendance-eligibility': {
    'bug-strict-80': (input) => {
      const { attended, totalSessions } = input;
      if (!isStrictInt(attended) || !isStrictInt(totalSessions) || totalSessions <= 0 || attended < 0 || attended > totalSessions)
        return { error: "INVALID_ATTENDANCE" };
      if (attended * 100 > 80 * totalSessions)
        return { value: "ELIGIBLE" };
      if (attended * 100 >= 60 * totalSessions)
        return { value: "WARNING" };
      return { value: "INELIGIBLE" };
    },
  },
};
