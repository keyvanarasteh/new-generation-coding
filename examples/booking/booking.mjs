export function canBook(freeSeats) {
  return freeSeats > 0;
}

export function canBookBeforeFix(freeSeats) {
  return freeSeats >= 0;
}
