import type { LessonId } from './curriculum';

export const pilotLessons = [
  'name-inputs-outputs', 'put-steps-in-order', 'first-decision', 'last-available-seat',
  'checkable-agent-task', 'read-the-diff', 'build-room-booking-checker',
] as const satisfies readonly LessonId[];
